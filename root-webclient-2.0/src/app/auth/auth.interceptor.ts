import { HttpInterceptorFn } from '@angular/common/http';
import { environment } from '@environments/environment.prod';
import { storedToken } from './auth';

// Sends the token to our own API only, never to third-party hosts.
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = storedToken();
  if (!token || !req.url.startsWith(environment.apiUrl)) {
    return next(req);
  }
  return next(req.clone({ setHeaders: { Authorization: `Bearer ${token}` } }));
};
