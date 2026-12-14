import { Injectable, signal } from '@angular/core';

// Mock sign-in: the public demo account from root.flossk.org demo 2.0.html, which the login page shows.
export const DEMO_ACCOUNT = { email: 'valmir.mustafa@flossk.org', password: '12345678' } as const;

@Injectable({ providedIn: 'root' })
export class Auth {
  private readonly session = signal(false);
  readonly loggedIn = this.session.asReadonly();

  // The page the guard turned away, so the login can send the visitor back to it.
  redirectUrl: string | null = null;

  login(email: string, password: string): boolean {
    const valid =
      email.trim().toLowerCase() === DEMO_ACCOUNT.email && password === DEMO_ACCOUNT.password;
    if (valid) {
      this.session.set(true);
    }
    return valid;
  }

  logout() {
    this.session.set(false);
  }
}
