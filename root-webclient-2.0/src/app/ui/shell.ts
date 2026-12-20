import {
  ChangeDetectionStrategy,
  Component,
  Directive,
  ElementRef,
  Injectable,
  computed,
  inject,
  input,
  signal,
} from '@angular/core';
import { Router } from '@angular/router';
import { Auth } from '../auth/auth';
import { APPS } from './apps';
import { CommandPalette, DemoGuide, ToastService } from './overlays';
import { ThemeService } from './theme.service';

export interface Crumb {
  label: string;
  link?: string;
}

export interface Notice {
  id: string;
  text: string;
  when: string;
  unread: boolean;
}

@Injectable({ providedIn: 'root' })
export class Notifications {
  readonly notes = signal<Notice[]>([
    {
      id: '1',
      text: 'Blerim H. logged a contribution for you to confirm',
      when: '50 min ago',
      unread: true,
    },
    { id: '2', text: 'Genc T. asked to become a Contributing Member', when: '20 h ago', unread: true },
    { id: '3', text: 'Vote open: Admit Blerim H. as a Full Member', when: '22 h ago', unread: true },
    {
      id: '4',
      text: 'Arta K.’s expense is waiting for a Board signature',
      when: 'yesterday',
      unread: true,
    },
  ]);
  readonly unread = computed(() => this.notes().filter((note) => note.unread).length);

  markAll() {
    this.notes.update((notes) => notes.map((note) => ({ ...note, unread: false })));
  }
}

@Directive({
  selector: '[ui-popover]',
  standalone: false,
  exportAs: 'uiPopover',
  host: {
    class: 'rel',
    '(document:click)': 'onDocument($event)',
    '(document:keydown.escape)': 'close()',
  },
})
export class UiPopover {
  private readonly host = inject(ElementRef<HTMLElement>);
  readonly open = signal(false);

  toggle(event: Event) {
    event.stopPropagation();
    this.open.update((open) => !open);
  }

  close() {
    if (!this.open()) {
      return;
    }
    this.open.set(false);
    (this.host.nativeElement.querySelector('[uiPopoverTrigger]') as HTMLElement | null)?.focus();
  }

  onDocument(event: Event) {
    if (!this.open()) {
      return;
    }
    if (event.target instanceof Node && this.host.nativeElement.contains(event.target)) {
      return;
    }
    this.open.set(false);
  }
}

@Directive({
  selector: '[uiPopoverTrigger]',
  standalone: false,
  host: {
    '(click)': 'popover.toggle($event)',
    '[attr.aria-expanded]': 'popover.open()',
  },
})
export class UiPopoverTrigger {
  readonly popover = inject(UiPopover);
}

@Directive({
  selector: '[uiPopoverPanel]',
  standalone: false,
  host: {
    class: 'pop',
    '[style.display]': 'popover.open() ? null : "none"',
    '[attr.inert]': 'popover.open() ? null : ""',
    '(click)': 'popover.close()',
  },
})
export class UiPopoverPanel {
  readonly popover = inject(UiPopover);
}

@Directive({
  selector: 'button[ui-menu-item], a[ui-menu-item]',
  standalone: false,
  host: { class: 'mi' },
})
export class UiMenuItem {}

@Component({
  selector: 'ui-announcement-bar',
  standalone: false,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <span><ng-content /></span>
    <button class="striplink" type="button" (click)="guide.toggle()">
      Demo guide · {{ guide.doneCount() }} of {{ guide.steps().length }}
    </button>
  `,
  host: { class: 'strip' },
})
export class UiAnnouncementBar {
  protected readonly guide = inject(DemoGuide);
}

@Component({
  selector: 'ui-navbar',
  standalone: false,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ng-content select="[navbar-start]" />
    <span class="sp"></span>
    <ng-content select="[navbar-end]" />
  `,
  host: { class: 'bar' },
})
export class UiNavbar {}

@Component({
  selector: 'ui-breadcrumb',
  standalone: false,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @for (item of items(); track item.label; let last = $last) {
      @if (item.link) {
        <a [routerLink]="item.link">{{ item.label }}</a>
      } @else {
        <b>{{ item.label }}</b>
      }
      @if (!last) {
        <span>/</span>
      }
    }
  `,
  host: { class: 'crumbs', 'aria-label': 'Breadcrumb' },
})
export class UiBreadcrumb {
  readonly items = input<readonly Crumb[]>([]);
}

@Component({
  selector: 'button[ui-search-button]',
  standalone: false,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ui-icon name="search" [size]="16" />
    <span>Search</span>
    <kbd>Ctrl K</kbd>
  `,
  host: {
    class: 'barbtn',
    type: 'button',
    'aria-label': 'Search',
    '(click)': 'palette.toggle()',
  },
})
export class UiSearchButton {
  private readonly palette = inject(CommandPalette);
}

@Component({
  selector: 'ui-status-pill',
  standalone: false,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ui-status-dot [on]="on()" />
    <span class="st-t">{{ label() }}</span>
  `,
  host: { class: 'status' },
})
export class UiStatusPill {
  readonly on = input(true);
  readonly label = input.required<string>();
}

@Component({
  selector: 'ui-app-launcher',
  standalone: false,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="popgrid">
      @for (app of apps; track app.path) {
        <a [routerLink]="app.path">
          <ui-icon [name]="app.icon" [size]="22" />
          {{ app.label }}
        </a>
      }
    </div>
  `,
})
export class UiAppLauncher {
  protected readonly apps = APPS;
}

@Component({
  selector: 'ui-theme-toggle',
  standalone: false,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <span ui-segmented [value]="theme.choice()" (valueChange)="theme.setChoice($event)" aria-label="Color theme">
      <button ui-segment value="system">System</button>
      <button ui-segment value="light">Light</button>
      <button ui-segment value="dark">Dark</button>
    </span>
  `,
})
export class UiThemeToggle {
  protected readonly theme = inject(ThemeService);
}

@Component({
  selector: 'ui-notifications-menu',
  standalone: false,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="ph" style="padding: 4px 8px">
      <span>Notifications</span>
      <button class="lk" type="button" (click)="markAll($event)">Mark all read</button>
    </div>
    @for (note of notes.notes(); track note.id) {
      <button ui-menu-item type="button">
        <ui-status-dot [on]="note.unread" />
        <span class="stack">
          <span>{{ note.text }}</span>
          <span class="small muted">{{ note.when }}</span>
        </span>
      </button>
    }
  `,
})
export class UiNotificationsMenu {
  protected readonly notes = inject(Notifications);

  markAll(event: Event) {
    event.stopPropagation();
    this.notes.markAll();
  }
}

@Component({
  selector: 'ui-account-menu',
  standalone: false,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="row start" style="padding: 6px 8px">
      <ui-avatar [initials]="auth.initials()" [size]="36" />
      <span class="stack">
        <b>{{ auth.displayName() }}</b>
        @if (auth.roleLabel()) {
          <span class="small muted">{{ auth.roleLabel() }}</span>
        }
        @if (auth.user(); as user) {
          <span class="small muted">{{ user.email }}</span>
        }
      </span>
    </div>
    <a ui-menu-item routerLink="/profile">Profile and contributions</a>
    <hr />
    <p class="eyebrow" style="padding: 4px 8px">Theme</p>
    <div style="padding: 4px 8px"><ui-theme-toggle /></div>
    <hr />
    <p class="eyebrow" style="padding: 4px 8px">Demo · view as</p>
    @for (person of people; track person.initials) {
      <button ui-menu-item type="button" (click)="viewAs(person.name)">
        <ui-avatar [initials]="person.initials" [size]="24" />
        <span class="stack">
          <span>{{ person.name }}</span>
          <span class="small muted">{{ person.role }}</span>
        </span>
      </button>
    }
    <hr />
    <button ui-menu-item type="button" (click)="logout()">Log out</button>
  `,
})
export class UiAccountMenu {
  protected readonly auth = inject(Auth);
  private readonly router = inject(Router);
  private readonly toast = inject(ToastService);
  protected readonly people = [
    { initials: 'VM', name: 'Valmir Mustafa', role: 'Board · Admin' },
    { initials: 'AK', name: 'Arta K.', role: 'Board' },
    { initials: 'ES', name: 'Endrit S.', role: 'Full Member' },
    { initials: 'DM', name: 'Drita M.', role: 'Full Member' },
    { initials: 'BH', name: 'Blerim H.', role: 'Contributing Member' },
    { initials: 'LB', name: 'Lirie B.', role: 'Contributing Member' },
    { initials: 'GT', name: 'Genc T.', role: 'Community' },
    { initials: 'MD', name: 'Mira D.', role: 'Community' },
  ];

  viewAs(name: string) {
    this.toast.show(`Demo only: still signed in as ${this.auth.displayName()}, not ${name}.`, 'info');
  }

  logout() {
    this.auth.logout();
    void this.router.navigateByUrl('/login');
  }
}

@Component({
  selector: 'ui-sidebar',
  standalone: false,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content />',
  host: {
    '[class.light]': 'variant() === "light"',
    '[class.dark]': 'variant() === "dark"',
  },
})
export class UiSidebar {
  readonly variant = input<'light' | 'dark'>('light');
}

@Directive({
  selector: 'button[ui-sidebar-item]',
  standalone: false,
  host: {
    type: 'button',
    '[class.on]': 'active()',
  },
})
export class UiSidebarItem {
  readonly active = input(false);
}
