import { ChangeDetectionStrategy, Component, input } from '@angular/core';

export type IconName =
  | 'search'
  | 'apps'
  | 'home'
  | 'projects'
  | 'events'
  | 'wiki'
  | 'chat'
  | 'volunteers'
  | 'pub'
  | 'members'
  | 'elections'
  | 'finance'
  | 'clock'
  | 'admin'
  | 'bell';

@Component({
  selector: 'ui-icon',
  standalone: false,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <svg
      [attr.width]="size()"
      [attr.height]="size()"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.8"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      @switch (name()) {
        @case ('search') {
          <circle cx="11" cy="11" r="6.5" />
          <path d="M16 16l4.5 4.5" />
        }
        @case ('apps') {
          <rect x="4" y="4" width="6" height="6" rx="1" />
          <rect x="14" y="4" width="6" height="6" rx="1" />
          <rect x="4" y="14" width="6" height="6" rx="1" />
          <rect x="14" y="14" width="6" height="6" rx="1" />
        }
        @case ('home') {
          <path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z" />
        }
        @case ('projects') {
          <rect x="3" y="4" width="5" height="16" rx="1" />
          <rect x="10" y="4" width="5" height="10" rx="1" />
          <rect x="17" y="4" width="4" height="13" rx="1" />
        }
        @case ('events') {
          <rect x="3" y="5" width="18" height="16" rx="2" />
          <path d="M3 10h18M8 3v4M16 3v4" />
        }
        @case ('wiki') {
          <path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z" />
          <path d="M5 17a3 3 0 0 1 3-3h11" />
        }
        @case ('chat') {
          <path d="M4 5h16v11H9l-5 4z" />
        }
        @case ('volunteers') {
          <path d="M12 3l2.7 5.6 6.1.8-4.5 4.3 1.1 6.1L12 16.9l-5.4 2.9 1.1-6.1L3.2 9.4l6.1-.8z" />
        }
        @case ('pub') {
          <path d="M6 4h12l-1.5 9a4.5 4.5 0 0 1-9 0z" />
          <path d="M12 17v4M8 21h8" />
        }
        @case ('members') {
          <circle cx="9" cy="8" r="3.5" />
          <path d="M2.5 20a6.5 6.5 0 0 1 13 0" />
          <circle cx="17.5" cy="9" r="2.5" />
          <path d="M17.5 14.5a4.5 4.5 0 0 1 4 5" />
        }
        @case ('elections') {
          <rect x="4" y="12" width="16" height="8" rx="1" />
          <path d="M8 12l3-7 5 2-2 5M9.5 16h5" />
        }
        @case ('finance') {
          <circle cx="12" cy="12" r="8.5" />
          <path d="M15 8.5a4.5 4.5 0 1 0 0 7M7.5 11h5M7.5 13.5h5" />
        }
        @case ('clock') {
          <path d="M6 21V4h10v17M3 21h18" />
          <circle cx="13" cy="12.5" r=".8" />
        }
        @case ('admin') {
          <circle cx="12" cy="12" r="3" />
          <path
            d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1"
          />
        }
        @case ('bell') {
          <path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2H4.5z" />
          <path d="M10 20.5h4" />
        }
      }
    </svg>
  `,
  host: { style: 'display: contents' },
})
export class UiIcon {
  readonly name = input.required<IconName>();
  readonly size = input(18);
}
