import { afterNextRender, Component, ElementRef, inject, signal, viewChild } from '@angular/core';
import { Router } from '@angular/router';
import { Auth } from '../auth/auth';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.html',
})
export class Login {
  private readonly auth = inject(Auth);
  private readonly router = inject(Router);
  private readonly emailField = viewChild.required<ElementRef<HTMLInputElement>>('emailField');

  protected readonly email = signal('');
  protected readonly password = signal('');
  protected readonly error = signal('');
  protected readonly submitting = signal(false);

  constructor() {
    afterNextRender(() => this.emailField().nativeElement.focus());
  }

  protected submit() {
    if (!this.email().trim() || !this.password()) {
      this.error.set('Enter your email and password.');
      return;
    }
    this.error.set('');
    this.submitting.set(true);
    this.auth.login(this.email(), this.password()).subscribe({
      next: () => {
        const target = this.auth.redirectUrl ?? '/dashboard';
        this.auth.redirectUrl = null;
        this.router.navigateByUrl(target, { replaceUrl: true });
      },
      error: (err: Error) => {
        this.error.set(err.message);
        this.submitting.set(false);
      },
    });
  }
}
