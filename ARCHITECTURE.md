# FLOSSK CRM architecture

FLOSSK CRM manages membership, projects, events, inventory, courses, and other FLOSSK activities. It has two application builds: an Angular single-page application that runs in the browser, and an ASP.NET Core API that owns business rules and persistence. The backend is a **layered monolith**: its API, Business, and Data projects ship together as one process and share one PostgreSQL database.

## Production request paths

```mermaid
flowchart LR
    Browser -->|HTTPS| Caddy
    Caddy -->|"/api/*"| API["ASP.NET Core API"]
    Caddy -->|Other paths| Nginx["Nginx: Angular assets"]
    Nginx -->|"/hubs/* and /uploads/*"| API
    API -->|EF Core / Npgsql| DB[(PostgreSQL)]
    API -->|Scan file content| ClamAV
    API -->|Read and write files| Uploads[(Uploads volume)]
```

[Caddy](./Caddyfile) terminates HTTPS. It sends API requests directly to the backend, with one exception: certificate verification links under `/api/certificates/verify/` redirect to the browser route `/verify/:token`. [Nginx](./flossk-webclient/nginx.conf) serves the compiled client and falls back to `index.html` for Angular routes, so a direct visit to `/dashboard/projects` loads the app. It forwards hub connections and upload requests to the API rather than treating them as page routes.

## Code map

| Area | Responsibility |
| --- | --- |
| [Web client](./flossk-webclient/src) | Angular 20 and PrimeNG. [main.ts](./flossk-webclient/src/main.ts) starts the app; [app.config.ts](./flossk-webclient/src/app.config.ts) wires the router, HTTP interceptors, and UI theme. [Routes](./flossk-webclient/src/app.routes.ts) separate public pages from the guarded dashboard. [Feature services](./flossk-webclient/src/app/pages/service) make HTTP calls and manage client-side state. |
| [FlosskMS.API](./flossk-ms/FlosskMS.API) | The .NET 10 host. [Program.cs](./flossk-ms/FlosskMS.API/Program.cs) registers dependencies, configures authentication and middleware, and maps controllers, the SignalR hub, and metrics. [Controllers](./flossk-ms/FlosskMS.API/Controllers) define the HTTP routes and their access rules. |
| [FlosskMS.Business](./flossk-ms/FlosskMS.Business) | Feature services validate requests, query and update the database context, and map entities to API DTOs. [Domain events](./flossk-ms/FlosskMS.Business/DomainEvents) let a feature trigger side effects such as audit logs or notifications without implementing those effects itself. |
| [FlosskMS.Data](./flossk-ms/FlosskMS.Data) | [ApplicationDbContext](./flossk-ms/FlosskMS.Data/ApplicationDbContext.cs) models both ASP.NET Core Identity and CRM records. Entities and [EF Core migrations](./flossk-ms/FlosskMS.Data/Migrations) live here. On startup the API applies pending migrations, then invokes the [seeder](./flossk-ms/FlosskMS.Data/DbSeeder.cs) for roles and the initial administrator. |
| [FlosskMS.Tests](./flossk-ms/FlosskMS.Tests) | Backend service tests and opt-in notification integration tests. The latter use a local SMTP test server and a mock Web Push endpoint. |

## One request end to end: publishing an announcement

1. The dashboard calls the [Angular announcements service](./flossk-webclient/src/app/pages/service/announcements.service.ts), which posts to `/api/Announcements`. The [auth interceptor](./flossk-webclient/src/app/pages/service/auth.interceptor.ts) attaches the signed-in user's JWT as a bearer token. Angular guards control navigation; the API validates the token and enforces the `Admin` role on the [create endpoint](./flossk-ms/FlosskMS.API/Controllers/AnnouncementsController.cs).
2. The controller passes the request and current user to [AnnouncementService](./flossk-ms/FlosskMS.Business/Services/AnnouncementService.cs). The service validates the fields, maps the DTO to an entity, and saves the announcement to PostgreSQL.
3. After saving, the service publishes `AnnouncementCreatedEvent`. The [dispatcher](./flossk-ms/FlosskMS.Business/DomainEvents/DomainEventDispatcher.cs) awaits registered handlers **in the same process and request**. The [announcement notification handler](./flossk-ms/FlosskMS.Business/DomainEvents/Announcements/AnnouncementNotificationHandler.cs) selects recipients other than the author.
4. [NotificationService](./flossk-ms/FlosskMS.Business/Services/NotificationService.cs) stores a notification per recipient. For a connected user it sends the update through [SignalR](./flossk-ms/FlosskMS.API/Hubs/NotificationHub.cs) at `/hubs/notifications`; otherwise it attempts Web Push to subscribed browsers. The notification history lives in PostgreSQL, while live connection and presence tracking are local to the API process.

## What persists where

PostgreSQL holds structured records, including relationships such as project membership, inventory checkouts, and file ownership. For uploads handled by [FileService](./flossk-ms/FlosskMS.Business/Services/FileService.cs), the API validates the file and requests a ClamAV scan before writing it. A failed scan or malware finding rejects the upload. Accepted bytes go to disk; their path, owner, size, content type, and scan result go into PostgreSQL. Restoring those uploads therefore requires **both** the database and the uploads volume.

## Build and deployment

| | Local development | Production |
| --- | --- | --- |
| Application | Run `npm start` in [flossk-webclient](./flossk-webclient) and `dotnet run --project FlosskMS.API` in [flossk-ms](./flossk-ms). The browser on port `4200` calls the API on `localhost:5267`. | The [client Dockerfile](./flossk-webclient/Dockerfile) builds with Node.js and copies the static output into Nginx. The [API Dockerfile](./flossk-ms/FlosskMS.API/Dockerfile) publishes the .NET application into an ASP.NET runtime image listening on `8080`. |
| Infrastructure | [Development Compose](./docker-compose.dev.yml) runs dependencies and operational tools, not the client or API. PostgreSQL is available to the host on `5433`, ClamAV on `3310`. | [Production Compose](./docker-compose.prod.yml) runs the full stack. Containers reach dependencies by service name; named volumes preserve PostgreSQL data and uploads across container replacement. |
| Client API address | Despite its name, [environment.prod.ts](./flossk-webclient/src/environments/environment.prod.ts) supplies the localhost API URL for development. | The [Angular build configuration](./flossk-webclient/angular.json) replaces it with [environment.docker.ts](./flossk-webclient/src/environments/environment.docker.ts), so the browser uses `/api` on the same origin. |

The [Jenkins pipeline](./Jenkinsfile) restores and tests the backend solution before deploying eligible branch builds with production Compose. It targets staging first and falls back to the root domain if deployment or the HTTPS check fails. For operations, [Prometheus](./monitoring) scrapes the API's `/metrics` endpoint, and Dozzle provides container logs.
