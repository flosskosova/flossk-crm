import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { computed, inject, Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';
import { environment } from '@environments/environment.prod';
import { catchError, map, Observable, throwError } from 'rxjs';

// Same storage key as flossk-webclient, so both clients read the token the same way.
const TOKEN_KEY = 'auth_token';
const EXPIRATION_KEY = 'auth_expiration';

// Subset of the backend's AuthResponseDto returned by POST /api/Auth/login.
interface LoginResponse {
  token?: string;
  expiration?: string;
}

// Subset of the backend's UserDto returned by GET /api/Auth/me.
export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  roles: string[];
}

export function storedToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}

function hasValidSession(): boolean {
  const expiration = Date.parse(localStorage.getItem(EXPIRATION_KEY) ?? '');
  return !!storedToken() && expiration > Date.now();
}

// The backend answers a failed login with { errors: string[] }, and a malformed request
// (for example an invalid email) with ASP.NET validation details { errors: { Field: string[] } }.
function loginErrorMessage(err: unknown): string {
  if (err instanceof HttpErrorResponse) {
    if (err.status === 0) {
      return 'Could not reach the server. Try again in a moment.';
    }
    const errors: unknown = err.error?.errors;
    const first = Array.isArray(errors)
      ? errors[0]
      : errors && typeof errors === 'object'
        ? Object.values(errors).flat()[0]
        : undefined;
    if (typeof first === 'string') {
      return first;
    }
  }
  return 'Could not log in. Try again.';
}

@Injectable({ providedIn: 'root' })
export class Auth {
  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);
  private readonly session = signal(hasValidSession());
  readonly loggedIn = this.session.asReadonly();

  /** The signed-in user from GET /api/Auth/me, or null until it has loaded. */
  readonly user = signal<User | null>(null);
  readonly displayName = computed(() => {
    const user = this.user();
    return user ? `${user.firstName} ${user.lastName}`.trim() || user.email : '';
  });
  readonly initials = computed(() => {
    const user = this.user();
    if (!user) {
      return '?';
    }
    const letters = [user.firstName, user.lastName].map((part) => part.trim().charAt(0));
    return (letters.join('') || user.email.charAt(0)).toUpperCase();
  });
  readonly roleLabel = computed(() => this.user()?.roles.join(' · ') ?? '');

  // The page the guard turned away, so the login can send the visitor back to it.
  redirectUrl: string | null = null;

  constructor() {
    // A session restored from storage has a token but no user yet.
    if (this.session()) {
      this.loadUser();
    }
  }

  login(email: string, password: string): Observable<void> {
    return this.http
      .post<LoginResponse>(`${environment.apiUrl}/Auth/login`, { email: email.trim(), password })
      .pipe(
        map((response) => {
          if (!response.token || !response.expiration) {
            throw new Error('The server did not return a session.');
          }
          localStorage.setItem(TOKEN_KEY, response.token);
          localStorage.setItem(EXPIRATION_KEY, response.expiration);
          this.session.set(true);
          this.loadUser();
        }),
        catchError((err) => throwError(() => new Error(loginErrorMessage(err)))),
      );
  }

  logout() {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(EXPIRATION_KEY);
    this.session.set(false);
    this.user.set(null);
  }

  private loadUser() {
    this.http.get<User>(`${environment.apiUrl}/Auth/me`).subscribe({
      next: (user) => {
        // Ignore a reply that arrives after the user has logged out.
        if (this.session()) {
          this.user.set(user);
        }
      },
      error: (err: HttpErrorResponse) => {
        // The server no longer accepts the token, so the session is over.
        if (err.status === 401) {
          this.logout();
          void this.router.navigateByUrl('/login');
        }
      },
    });
  }
}
