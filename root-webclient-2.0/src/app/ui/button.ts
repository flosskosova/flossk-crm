import { booleanAttribute, ChangeDetectionStrategy, Component, Directive, input } from '@angular/core';

export type ButtonVariant =
  | 'primary'
  | 'line'
  | 'brand'
  | 'quiet'
  | 'link'
  | 'ok'
  | 'warn'
  | 'bad'
  | 'info';

@Directive({
  selector: 'button[ui-button], a[ui-button]',
  standalone: false,
  host: {
    '[class.btn]': 'variant() !== "link"',
    '[class.lk]': 'variant() === "link"',
    '[class.line]': 'variant() === "line"',
    '[class.brand]': 'variant() === "brand"',
    '[class.quiet]': 'variant() === "quiet"',
    '[class.ok]': 'variant() === "ok"',
    '[class.warn]': 'variant() === "warn"',
    '[class.bad]': 'variant() === "bad"',
    '[class.info]': 'variant() === "info"',
    '[class.sm]': 'size() === "sm"',
    '[class.lg]': 'size() === "lg"',
    '[class.block]': 'block()',
  },
})
export class UiButton {
  readonly variant = input<ButtonVariant>('primary');
  readonly size = input<'sm' | 'md' | 'lg'>('md');
  readonly block = input(false, { transform: booleanAttribute });
}

@Component({
  selector: 'button[ui-icon-button]',
  standalone: false,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ng-content />
    @if (badge()) {
      <span class="badge">{{ badge() }}</span>
    }
  `,
  host: { class: 'iconbtn', type: 'button', '[attr.aria-label]': 'label()' },
})
export class UiIconButton {
  readonly label = input.required<string>();
  readonly badge = input<number | null>(null);
}
