import { afterNextRender, Component, ElementRef, inject, signal, viewChild } from '@angular/core';
import { Router } from '@angular/router';
import { Auth, DEMO_ACCOUNT } from '../auth/auth';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.html',
})
export class Login {
  private readonly auth = inject(Auth);
  private readonly router = inject(Router);
  private readonly emailField = viewChild.required<ElementRef<HTMLInputElement>>('emailField');

  protected readonly demo = DEMO_ACCOUNT;
  protected readonly email = signal('');
  protected readonly password = signal('');
  protected readonly error = signal('');

  constructor() {
    afterNextRender(() => this.emailField().nativeElement.focus());
  }

  protected fill() {
    this.email.set(this.demo.email);
    this.password.set(this.demo.password);
    this.error.set('');
  }

  protected submit() {
    if (!this.email().trim() || !this.password()) {
      this.error.set('Enter the demo email and password.');
    } else if (!this.auth.login(this.email(), this.password())) {
      this.error.set('That doesn’t match. Use the demo account shown below.');
    } else {
      const target = this.auth.redirectUrl ?? '/dashboard';
      this.auth.redirectUrl = null;
      this.router.navigateByUrl(target, { replaceUrl: true });
    }
  }
}
