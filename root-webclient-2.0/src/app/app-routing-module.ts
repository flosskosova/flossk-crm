import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { authGuard } from './auth/auth-guard';

const routes: Routes = [
  {
    path: 'login',
    title: 'Log in',
    loadChildren: () => import('./login/login-module').then((m) => m.LoginModule),
  },
  {
    path: 'apply',
    title: 'Membership application',
    loadChildren: () =>
      import('./membership-application/membership-application-module').then(
        (m) => m.MembershipApplicationModule,
      ),
  },
  {
    path: '',
    canActivate: [authGuard],
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      {
        path: 'dashboard',
        title: 'Home',
        loadChildren: () => import('./dashboard/dashboard-module').then((m) => m.DashboardModule),
      },
      {
        path: 'profile',
        title: 'Profile',
        loadChildren: () => import('./profile/profile-module').then((m) => m.ProfileModule),
      },
      {
        path: 'projects',
        title: 'Projects',
        loadChildren: () => import('./projects/projects-module').then((m) => m.ProjectsModule),
      },
      {
        path: 'events',
        title: 'Events',
        loadChildren: () => import('./events/events-module').then((m) => m.EventsModule),
      },
      {
        path: 'wiki',
        title: 'Wiki',
        loadChildren: () => import('./wiki/wiki-module').then((m) => m.WikiModule),
      },
      {
        path: 'chat',
        title: 'Chat',
        loadChildren: () => import('./chat/chat-module').then((m) => m.ChatModule),
      },
      {
        path: 'volunteers',
        title: 'Volunteers',
        loadChildren: () =>
          import('./volunteers/volunteers-module').then((m) => m.VolunteersModule),
      },
      {
        path: 'pub',
        title: 'Pub',
        loadChildren: () => import('./pub/pub-module').then((m) => m.PubModule),
      },
      {
        path: 'members',
        title: 'Members',
        loadChildren: () => import('./members/members-module').then((m) => m.MembersModule),
      },
      {
        path: 'elections',
        title: 'Elections',
        loadChildren: () => import('./elections/elections-module').then((m) => m.ElectionsModule),
      },
      {
        path: 'finance',
        title: 'Finance',
        loadChildren: () => import('./finance/finance-module').then((m) => m.FinanceModule),
      },
      {
        path: 'clock-in-log',
        title: 'Clock-in log',
        loadChildren: () =>
          import('./clock-in-log/clock-in-log-module').then((m) => m.ClockInLogModule),
      },
      {
        path: 'admin',
        title: 'Admin',
        loadChildren: () => import('./admin/admin-module').then((m) => m.AdminModule),
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { scrollPositionRestoration: 'enabled' })],
  exports: [RouterModule],
})
export class AppRoutingModule {}
