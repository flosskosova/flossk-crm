import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, TitleStrategy } from '@angular/router';
import { filter, map } from 'rxjs';
import { Auth } from './auth/auth';
import { Crumb, Notifications } from './ui/shell';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
})
export class App {
  private readonly router = inject(Router);
  private readonly titleStrategy = inject(TitleStrategy);

  protected readonly auth = inject(Auth);
  protected readonly notes = inject(Notifications);

  protected readonly page = toSignal(
    this.router.events.pipe(
      filter((event) => event instanceof NavigationEnd),
      map(() => this.titleStrategy.buildTitle(this.router.routerState.snapshot)),
    ),
  );

  protected readonly crumbs = computed<Crumb[]>(() => {
    const page = this.page();
    if (!page) {
      return [];
    }
    if (page === 'Home') {
      return [{ label: 'Home' }];
    }
    return [{ label: 'Home', link: '/dashboard' }, { label: page }];
  });
}
