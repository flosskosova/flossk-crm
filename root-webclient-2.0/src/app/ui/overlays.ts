import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  Injectable,
  computed,
  effect,
  inject,
  input,
  signal,
} from '@angular/core';
import { Router } from '@angular/router';
import { APPS } from './apps';

export type ToastTone = 'default' | 'ok' | 'bad' | 'info';

@Injectable({ providedIn: 'root' })
export class ToastService {
  readonly message = signal<string | null>(null);
  readonly tone = signal<ToastTone>('default');
  private timer = 0;

  show(message: string, tone: ToastTone = 'default') {
    this.message.set(message);
    this.tone.set(tone);
    window.clearTimeout(this.timer);
    this.timer = window.setTimeout(() => this.message.set(null), 2800);
  }
}

@Injectable({ providedIn: 'root' })
export class ModalService {
  readonly active = signal<string | null>(null);

  open(id: string) {
    this.active.set(id);
  }

  close() {
    this.active.set(null);
  }

  isOpen(id: string) {
    return this.active() === id;
  }
}

export interface GuideStep {
  id: string;
  title: string;
  detail: string;
  link: string;
  done: boolean;
}

@Injectable({ providedIn: 'root' })
export class DemoGuide {
  readonly open = signal(false);
  readonly steps = signal<GuideStep[]>([
    { id: 'login', title: 'Log in with the demo account', detail: 'Nothing you type is sent.', link: '/login', done: false },
    { id: 'home', title: 'Look around Home', detail: 'Apps, to-dos and the contribution graph.', link: '/dashboard', done: false },
    { id: 'projects', title: 'Open a project', detail: 'Every project has a board, a wiki page and a channel.', link: '/projects', done: false },
    { id: 'events', title: 'Check the calendar', detail: 'Public events also show on the front page.', link: '/events', done: false },
    { id: 'wiki', title: 'Read the wiki', detail: 'Signed in through root.', link: '/wiki', done: false },
    { id: 'chat', title: 'Say hello in chat', detail: 'Channels follow your projects and tier.', link: '/chat', done: false },
    { id: 'volunteers', title: 'See volunteer shifts', detail: 'Your root account is your volunteer account.', link: '/volunteers', done: false },
    { id: 'pub', title: 'Check the Wednesday crew', detail: 'One or two members get the space ready.', link: '/pub', done: false },
    { id: 'members', title: 'Browse the directory', detail: 'One record per person, shared by every app.', link: '/members', done: false },
    { id: 'elections', title: 'Read an open vote', detail: 'Full Members and the Board vote.', link: '/elections', done: false },
    { id: 'finance', title: 'Review an expense', detail: 'Granted apps open only by grant.', link: '/finance', done: false },
  ]);

  readonly doneCount = computed(() => this.steps().filter((step) => step.done).length);

  toggle() {
    this.open.update((open) => !open);
  }

  close() {
    this.open.set(false);
  }

  complete(id: string) {
    this.steps.update((steps) => steps.map((step) => (step.id === id ? { ...step, done: true } : step)));
    this.open.set(false);
  }
}

@Injectable({ providedIn: 'root' })
export class CommandPalette {
  readonly open = signal(false);
  readonly query = signal('');
  readonly active = signal(0);

  toggle() {
    this.open.update((open) => !open);
    if (this.open()) {
      this.query.set('');
      this.active.set(0);
    }
  }

  close() {
    this.open.set(false);
  }
}

function focusable(root: HTMLElement): HTMLElement[] {
  return Array.from(
    root.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
    ),
  );
}

@Component({
  selector: 'ui-modal',
  standalone: false,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (visible()) {
      <div class="scrim" (click)="close()" (keydown)="trap($event)">
        <div
          class="modal"
          role="dialog"
          aria-modal="true"
          [attr.aria-label]="title()"
          (click)="$event.stopPropagation()"
        >
          <div class="ph">
            <span>{{ title() }}</span>
            <button ui-button variant="quiet" size="sm" type="button" (click)="close()">Close</button>
          </div>
          <ng-content />
        </div>
      </div>
    }
  `,
})
export class UiModal {
  readonly id = input.required<string>();
  readonly title = input('Dialog');
  private readonly modals = inject(ModalService);
  private readonly host = inject(ElementRef<HTMLElement>);
  protected readonly visible = computed(() => this.modals.active() === this.id());

  constructor() {
    effect(() => {
      if (!this.visible()) {
        return;
      }
      queueMicrotask(() => {
        const dialog = this.host.nativeElement.querySelector('.modal') as HTMLElement | null;
        focusable(dialog ?? this.host.nativeElement)[0]?.focus();
      });
    });
  }

  close() {
    this.modals.close();
  }

  trap(event: KeyboardEvent) {
    if (event.key === 'Escape') {
      event.preventDefault();
      this.close();
      return;
    }
    if (event.key !== 'Tab') {
      return;
    }
    const dialog = this.host.nativeElement.querySelector('.modal') as HTMLElement | null;
    const items = focusable(dialog ?? this.host.nativeElement);
    if (items.length === 0) {
      return;
    }
    const first = items[0];
    const last = items[items.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }
}

@Component({
  selector: 'ui-command-palette',
  standalone: false,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (palette.open()) {
      <div class="scrim" (click)="palette.close()">
        <div class="modal pal" role="dialog" aria-modal="true" aria-label="Search" (click)="$event.stopPropagation()">
          <input
            type="text"
            placeholder="Search apps"
            [value]="palette.query()"
            (input)="onQuery($event)"
            (keydown)="onInputKey($event)"
          />
          @for (app of filtered(); track app.path; let i = $index) {
            <a class="pi" [class.on]="i === palette.active()" [routerLink]="app.path" (click)="palette.close()">
              <ui-icon [name]="app.icon" [size]="18" />
              {{ app.label }}
            </a>
          }
          @if (filtered().length === 0) {
            <p class="small muted" style="padding: 8px 10px">No matching apps.</p>
          }
        </div>
      </div>
    }
  `,
  host: { '(document:keydown)': 'onDocumentKey($event)' },
})
export class UiCommandPalette {
  protected readonly palette = inject(CommandPalette);
  private readonly router = inject(Router);
  protected readonly filtered = computed(() => {
    const query = this.palette.query().trim().toLowerCase();
    return APPS.filter((app) => !query || app.label.toLowerCase().includes(query) || app.subtitle.toLowerCase().includes(query));
  });

  constructor() {
    effect(() => {
      if (!this.palette.open()) {
        return;
      }
      queueMicrotask(() => this.hostQuery()?.focus());
    });
  }

  private readonly element = inject(ElementRef<HTMLElement>);

  onQuery(event: Event) {
    const value = event.target instanceof HTMLInputElement ? event.target.value : '';
    this.palette.query.set(value);
    this.palette.active.set(0);
  }

  onInputKey(event: KeyboardEvent) {
    const items = this.filtered();
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      this.palette.active.update((index) => Math.min(items.length - 1, index + 1));
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      this.palette.active.update((index) => Math.max(0, index - 1));
    } else if (event.key === 'Enter') {
      event.preventDefault();
      const app = items[this.palette.active()];
      if (app) {
        this.palette.close();
        void this.router.navigateByUrl(app.path);
      }
    }
  }

  onDocumentKey(event: KeyboardEvent) {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      this.palette.toggle();
      return;
    }
    if (event.key === 'Escape' && this.palette.open()) {
      this.palette.close();
    }
  }

  private hostQuery() {
    return this.element.nativeElement.querySelector('input');
  }
}

@Component({
  selector: 'ui-drawer',
  standalone: false,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (guide.open()) {
      <aside class="drawer" role="dialog" aria-label="Demo guide">
        <div class="ph">
          <span>Demo guide</span>
          <button ui-button variant="quiet" size="sm" type="button" (click)="guide.close()">Close</button>
        </div>
        <p class="small muted">{{ guide.doneCount() }} of {{ guide.steps().length }} · sample data, nothing is saved.</p>
        @for (step of guide.steps(); track step.id) {
          <a class="step" [class.done]="step.done" [routerLink]="step.link" (click)="guide.complete(step.id)">
            <span class="tick">@if (step.done) { ✓ }</span>
            <span class="stack">
              <b>{{ step.title }}</b>
              <span class="small muted">{{ step.detail }}</span>
            </span>
          </a>
        }
      </aside>
    }
  `,
  host: { '(document:keydown.escape)': 'guide.close()' },
})
export class UiDrawer {
  protected readonly guide = inject(DemoGuide);
}

@Component({
  selector: 'ui-toast-outlet',
  standalone: false,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div
      class="toast"
      [class.show]="!!toasts.message()"
      [class.ok]="toasts.tone() === 'ok'"
      [class.bad]="toasts.tone() === 'bad'"
      [class.info]="toasts.tone() === 'info'"
      role="status"
    >
      {{ toasts.message() }}
    </div>
  `,
})
export class UiToastOutlet {
  protected readonly toasts = inject(ToastService);
}
