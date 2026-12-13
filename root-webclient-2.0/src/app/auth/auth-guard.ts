import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Auth } from './auth';

export const authGuard: CanActivateFn = (_route, state) => {
  const auth = inject(Auth);
  if (auth.loggedIn()) {
    return true;
  }
  auth.redirectUrl = state.url;
  return inject(Router).parseUrl('/login');
};
