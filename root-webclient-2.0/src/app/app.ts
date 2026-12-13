import { Component, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, TitleStrategy } from '@angular/router';
import { filter, map } from 'rxjs';
import { Auth } from './auth/auth';

type Menu = 'apps' | 'notes' | 'user';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  host: {
    '(document:click)': 'closeOutside($event)',
    '(document:keydown.escape)': 'menu.set(null)',
  },
})
export class App {
  private readonly router = inject(Router);
  private readonly titleStrategy = inject(TitleStrategy);

  protected readonly auth = inject(Auth);
  protected readonly menu = signal<Menu | null>(null);

  // The title of the active route, shown in the breadcrumb.
  protected readonly page = toSignal(
    this.router.events.pipe(
      filter((event) => event instanceof NavigationEnd),
      map(() => this.titleStrategy.buildTitle(this.router.routerState.snapshot)),
    ),
  );

  protected toggle(menu: Menu) {
    this.menu.update((open) => (open === menu ? null : menu));
  }

  protected logout() {
    this.auth.logout();
    this.router.navigateByUrl('/login');
  }

  protected closeOutside(event: Event) {
    const inside = event.target instanceof Element && event.target.closest('.rel');
    if (!inside) {
      this.menu.set(null);
    }
  }
}
