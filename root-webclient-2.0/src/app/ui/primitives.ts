import { ChangeDetectionStrategy, Component, computed, forwardRef, input, model, signal } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

export type TagTone = 'brand' | 'ok' | 'warn' | 'bad' | 'info' | 'line';

@Component({
  selector: 'ui-tag',
  standalone: false,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content />',
  host: {
    class: 'tag',
    '[class.ok]': 'tone() === "ok"',
    '[class.warn]': 'tone() === "warn"',
    '[class.bad]': 'tone() === "bad"',
    '[class.info]': 'tone() === "info"',
    '[class.line]': 'tone() === "line"',
  },
})
export class UiTag {
  readonly tone = input<TagTone>('brand');
}

@Component({
  selector: 'ui-tier',
  standalone: false,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content />',
  host: {
    class: 'tier',
    '[class.t1]': 'tier() === 1',
    '[class.t2]': 'tier() === 2',
    '[class.t3]': 'tier() === 3',
  },
})
export class UiTier {
  readonly tier = input<0 | 1 | 2 | 3>(1);
}

@Component({
  selector: 'ui-avatar',
  standalone: false,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '{{ initials() }}',
  host: {
    class: 'av',
    '[style.--s]': 'size() + "px"',
    'aria-hidden': 'true',
  },
})
export class UiAvatar {
  readonly initials = input.required<string>();
  readonly size = input(34);
}

@Component({
  selector: 'ui-avatar-group',
  standalone: false,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @for (person of visible(); track person) {
      <ui-avatar [initials]="person" [size]="size()" />
    }
    <ng-content />
  `,
  host: { class: 'row start', style: 'gap: 4px' },
})
export class UiAvatarGroup {
  readonly people = input<readonly string[]>([]);
  readonly size = input(24);
  readonly max = input(6);
  protected readonly visible = computed(() => this.people().slice(0, this.max()));
}

@Component({
  selector: 'ui-status-dot',
  standalone: false,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '',
  host: { class: 'dot', '[class.on]': 'on()' },
})
export class UiStatusDot {
  readonly on = input(false);
}

@Component({
  selector: 'ui-eyebrow',
  standalone: false,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content />',
  host: { class: 'eyebrow', style: 'display: block' },
})
export class UiEyebrow {}

@Component({
  selector: 'ui-rule',
  standalone: false,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '',
  host: { class: 'rule', style: 'display: block' },
})
export class UiRule {}

@Component({
  selector: 'ui-progress',
  standalone: false,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="fill" [class.okf]="tone() === 'ok'" [style.width.%]="pct()" [style.height.px]="height()"></div>
    @if (threshold()) {
      <span class="mark50"></span>
    }
  `,
  host: {
    class: 'track',
    style: 'display: block',
    '[style.height.px]': 'height()',
  },
})
export class UiProgress {
  readonly value = input(0);
  readonly max = input(100);
  readonly tone = input<'ink' | 'ok'>('ink');
  readonly threshold = input(false);
  readonly height = input<number | null>(null);
  protected readonly pct = computed(() => {
    const max = this.max();
    if (!max) {
      return 0;
    }
    return Math.max(0, Math.min(100, (this.value() / max) * 100));
  });
}

@Component({
  selector: 'ui-checkbox',
  standalone: false,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <label class="check">
      <input type="checkbox" [checked]="checked()" [disabled]="isDisabled()" (change)="toggle($event)" />
      <span><ng-content /></span>
    </label>
  `,
  host: { style: 'display: contents' },
  providers: [{ provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => UiCheckbox), multi: true }],
})
export class UiCheckbox implements ControlValueAccessor {
  readonly checked = model(false);
  readonly disabled = input(false);
  private readonly cvaDisabled = signal(false);
  private onChange: (value: boolean) => void = () => undefined;
  private onTouched: () => void = () => undefined;

  protected readonly isDisabled = computed(() => this.disabled() || this.cvaDisabled());

  toggle(event: Event) {
    const next = event.target instanceof HTMLInputElement && event.target.checked;
    this.checked.set(next);
    this.onChange(next);
    this.onTouched();
  }

  writeValue(value: boolean): void {
    this.checked.set(!!value);
  }

  registerOnChange(fn: (value: boolean) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.cvaDisabled.set(isDisabled);
  }
}

@Component({
  selector: 'ui-field',
  standalone: false,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <label class="f">
      {{ label() }}
      <ng-content />
      @if (error()) {
        <span class="err" role="alert">{{ error() }}</span>
      }
    </label>
  `,
  host: { style: 'display: contents' },
})
export class UiField {
  readonly label = input.required<string>();
  readonly error = input<string | null>(null);
}

@Component({
  selector: 'ui-callout',
  standalone: false,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content />',
  host: { class: 'hint' },
})
export class UiCallout {}
