import { Directive, inject, input, model } from '@angular/core';
import { ToastService } from './overlays';

@Directive({
  selector: '[ui-chip-group]',
  standalone: false,
  exportAs: 'uiChipGroup',
  host: { class: 'chips' },
})
export class UiChipGroup {
  readonly value = model('');

  select(value: string) {
    this.value.set(value);
  }
}

@Directive({
  selector: 'button[ui-chip]',
  standalone: false,
  host: {
    class: 'chip',
    type: 'button',
    '[class.on]': 'group.value() === value()',
    '(click)': 'group.select(value())',
  },
})
export class UiChip {
  readonly value = input.required<string>();
  private readonly group = inject(UiChipGroup);
}

@Directive({
  selector: '[ui-segmented]',
  standalone: false,
  host: { class: 'seg', role: 'group' },
})
export class UiSegmented {
  readonly value = model('');

  select(value: string) {
    this.value.set(value);
  }
}

@Directive({
  selector: 'button[ui-segment]',
  standalone: false,
  host: {
    type: 'button',
    '[class.on]': 'group.value() === value()',
    '(click)': 'group.select(value())',
  },
})
export class UiSegment {
  readonly value = input.required<string>();
  private readonly group = inject(UiSegmented);
}

@Directive({
  selector: '[ui-tabs]',
  standalone: false,
  host: { class: 'tabs', role: 'tablist' },
})
export class UiTabs {
  readonly value = model('');

  select(value: string) {
    this.value.set(value);
  }
}

@Directive({
  selector: 'button[ui-tab]',
  standalone: false,
  host: {
    class: 'tab',
    type: 'button',
    role: 'tab',
    '[class.on]': 'tabs.value() === value()',
    '[attr.aria-selected]': 'tabs.value() === value()',
    '(click)': 'tabs.select(value())',
  },
})
export class UiTab {
  readonly value = input.required<string>();
  private readonly tabs = inject(UiTabs);
}

@Directive({
  selector: '[ui-table]',
  standalone: false,
  host: { class: 'tablewrap' },
})
export class UiTable {}

@Directive({
  selector: '[uiAlign]',
  standalone: false,
  host: { '[class.r]': 'uiAlign() === "right"' },
})
export class UiAlign {
  readonly uiAlign = input<'left' | 'right'>('left');
}

@Directive({
  selector: '[ui-list]',
  standalone: false,
  host: { class: 'list' },
})
export class UiList {}

@Directive({
  selector: '[uiToast]',
  standalone: false,
  host: { '(click)': 'show()' },
})
export class UiToastAction {
  readonly uiToast = input.required<string>();
  readonly uiToastTone = input<'default' | 'ok' | 'bad' | 'info'>('default');
  private readonly toast = inject(ToastService);

  show() {
    this.toast.show(this.uiToast(), this.uiToastTone());
  }
}
