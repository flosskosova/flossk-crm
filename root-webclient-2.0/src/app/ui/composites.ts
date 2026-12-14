import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { IconName } from './icons';

@Component({
  selector: 'ui-page-header',
  standalone: false,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div>
      <ui-rule />
      <h1>{{ title() }}</h1>
      @if (subtitle()) {
        <p class="muted">{{ subtitle() }}</p>
      }
    </div>
    <ng-content select="[actions]" />
  `,
  host: { class: 'phead' },
})
export class UiPageHeader {
  readonly title = input.required<string>();
  readonly subtitle = input<string | null>(null);
}

@Component({
  selector: 'ui-panel',
  standalone: false,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (title()) {
      <div class="ph">
        <span>{{ title() }}</span>
        <ng-content select="[panel-action]" />
      </div>
    }
    <ng-content />
  `,
  host: { class: 'panel' },
})
export class UiPanel {
  readonly title = input<string | null>(null);
}

@Component({
  selector: 'ui-layout',
  standalone: false,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content />',
  host: {
    class: 'grid',
    '[class.home]': 'variant() === "home"',
    '[class.side]': 'variant() === "side"',
    '[class.trio]': 'variant() === "trio"',
    '[class.g2]': 'variant() === "g2"',
    '[class.g3]': 'variant() === "g3"',
    '[class.evgrid]': 'variant() === "evgrid"',
  },
})
export class UiLayout {
  readonly variant = input<'home' | 'side' | 'trio' | 'g2' | 'g3' | 'evgrid' | 'stack'>('stack');
}

@Component({
  selector: 'a[ui-app-tile]',
  standalone: false,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ui-icon [name]="icon()" [size]="20" />
    <span>{{ title() }}</span>
    <small>{{ subtitle() }}</small>
  `,
  host: { class: 'tile', '[class.grant]': 'grant()' },
})
export class UiAppTile {
  readonly icon = input.required<IconName>();
  readonly title = input.required<string>();
  readonly subtitle = input('');
  readonly grant = input(false);
}

@Component({
  selector: 'a[ui-member-card]',
  standalone: false,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ui-avatar [initials]="initials()" [size]="44" />
    <span class="stack" style="gap: 5px">
      <b>{{ name() }}</b>
      <span><ui-tier [tier]="tier()">{{ tierLabel() }}</ui-tier></span>
      <span class="small muted num">{{ points() }}</span>
      <span class="chips"><ng-content /></span>
    </span>
  `,
  host: { class: 'panel mcard', style: 'flex-direction: row' },
})
export class UiMemberCard {
  readonly initials = input.required<string>();
  readonly name = input.required<string>();
  readonly tier = input<0 | 1 | 2 | 3>(0);
  readonly tierLabel = input.required<string>();
  readonly points = input('');
}

@Component({
  selector: 'ui-stat',
  standalone: false,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <b>{{ value() }}</b>
    <span class="small muted"><ng-content /></span>
  `,
  host: { class: 'stat' },
})
export class UiStat {
  readonly value = input.required<string | number>();
}

@Component({
  selector: 'p[ui-feed-item]',
  standalone: false,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ng-content />
    <span class="when">{{ when() }}</span>
  `,
})
export class UiFeedItem {
  readonly when = input.required<string>();
}
