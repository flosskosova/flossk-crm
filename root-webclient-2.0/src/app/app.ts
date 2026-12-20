import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRouteSnapshot, NavigationEnd, Router } from '@angular/router';
import { filter, map } from 'rxjs';
import { Auth } from './auth/auth';
import { Crumb, Notifications } from './ui/shell';

/** One crumb per titled route on the way to the current page, e.g. Projects then SFK 2027. */
function trail(root: ActivatedRouteSnapshot): Crumb[] {
  const crumbs: Crumb[] = [];
  let link = '';
  for (let route: ActivatedRouteSnapshot | null = root; route; route = route.firstChild) {
    const path = route.url.map((segment) => segment.path).join('/');
    if (path) {
      link += '/' + path;
    }
    // Empty-path children inherit their parent's title, so skip repeats.
    if (route.title && route.title !== crumbs.at(-1)?.label) {
      crumbs.push({ label: route.title, link });
    }
  }
  return crumbs;
}

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
})
export class App {
  private readonly router = inject(Router);

  protected readonly auth = inject(Auth);
  protected readonly notes = inject(Notifications);

  private readonly trail = toSignal(
    this.router.events.pipe(
      filter((event) => event instanceof NavigationEnd),
      map(() => trail(this.router.routerState.snapshot.root)),
    ),
    { initialValue: [] },
  );

  protected readonly crumbs = computed<Crumb[]>(() => {
    const pages = this.trail();
    if (!pages.length) {
      return [];
    }
    if (pages[0].label === 'Home') {
      return [{ label: 'Home' }];
    }
    const current = pages[pages.length - 1];
    return [{ label: 'Home', link: '/dashboard' }, ...pages.slice(0, -1), { label: current.label }];
  });
}
