import {
  afterNextRender,
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  ElementRef,
  forwardRef,
  inject,
  input,
  signal,
  viewChild,
} from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

interface Point {
  x: number;
  y: number;
}

// Signatures stay dark ink on white in both themes, so the exported PNG reads the same everywhere.
const INK = '#141412';
const PAPER = '#FFFFFF';
const PEN_WIDTH = 2;

// Drawing pad for mouse, pen and touch. The form value is a PNG data URL, or '' while empty.
@Component({
  selector: 'ui-signature',
  standalone: false,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <canvas
      #pad
      class="sigpad"
      role="img"
      [attr.aria-label]="label()"
      (pointerdown)="start($event)"
      (pointermove)="move($event)"
      (pointerup)="end()"
      (pointercancel)="end()"
    ></canvas>
    <button
      ui-button
      variant="quiet"
      size="sm"
      type="button"
      [disabled]="isDisabled() || empty()"
      (click)="clear()"
    >
      Clear
    </button>
  `,
  host: { class: 'sig', '[class.off]': 'isDisabled()' },
  providers: [
    { provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => UiSignature), multi: true },
  ],
})
export class UiSignature implements ControlValueAccessor {
  readonly label = input('Signature pad');
  readonly disabled = input(false, { transform: booleanAttribute });

  private readonly pad = viewChild.required<ElementRef<HTMLCanvasElement>>('pad');
  private readonly cvaDisabled = signal(false);
  private strokes: Point[][] = [];
  private current: Point[] | null = null;
  private image: HTMLImageElement | null = null;
  private ready = false;
  private onChange: (value: string) => void = () => undefined;
  private onTouched: () => void = () => undefined;

  protected readonly empty = signal(true);
  protected readonly isDisabled = computed(() => this.disabled() || this.cvaDisabled());

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      this.ready = true;
      const observer = new ResizeObserver(() => this.resize());
      observer.observe(this.pad().nativeElement);
      destroyRef.onDestroy(() => observer.disconnect());
    });
  }

  protected start(event: PointerEvent) {
    if (this.isDisabled() || event.button !== 0) {
      return;
    }
    event.preventDefault();
    this.pad().nativeElement.setPointerCapture(event.pointerId);
    this.current = [this.point(event)];
    this.strokes.push(this.current);
    this.dot(this.current[0]);
  }

  protected move(event: PointerEvent) {
    const stroke = this.current;
    if (!stroke) {
      return;
    }
    const coalesced = event.getCoalescedEvents?.() ?? [];
    for (const sample of coalesced.length ? coalesced : [event]) {
      const next = this.point(sample);
      this.line(stroke[stroke.length - 1], next);
      stroke.push(next);
    }
  }

  protected end() {
    if (!this.current) {
      return;
    }
    this.current = null;
    this.empty.set(false);
    this.onChange(this.pad().nativeElement.toDataURL('image/png'));
    this.onTouched();
  }

  clear() {
    this.reset();
    this.onChange('');
    this.onTouched();
  }

  writeValue(value: string | null): void {
    this.reset();
    if (value) {
      const image = new Image();
      image.onload = () => {
        if (this.image === image) {
          this.paint();
        }
      };
      image.src = value;
      this.image = image;
      this.empty.set(false);
    }
  }

  registerOnChange(fn: (value: string) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.cvaDisabled.set(isDisabled);
  }

  private reset() {
    this.strokes = [];
    this.current = null;
    this.image = null;
    this.empty.set(true);
    this.paint();
  }

  // Resizing a canvas wipes it, so the backing store is matched to the CSS size and every stroke is redrawn.
  private resize() {
    const canvas = this.pad().nativeElement;
    const ratio = Math.max(window.devicePixelRatio || 1, 1);
    canvas.width = Math.round(canvas.clientWidth * ratio);
    canvas.height = Math.round(canvas.clientHeight * ratio);
    const context = this.context();
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    context.lineWidth = PEN_WIDTH;
    context.lineCap = 'round';
    context.lineJoin = 'round';
    context.strokeStyle = INK;
    this.paint();
  }

  private paint() {
    if (!this.ready) {
      return;
    }
    const canvas = this.pad().nativeElement;
    const context = this.context();
    context.fillStyle = PAPER;
    context.fillRect(0, 0, canvas.clientWidth, canvas.clientHeight);
    context.fillStyle = INK;
    if (this.image?.complete) {
      context.drawImage(this.image, 0, 0, canvas.clientWidth, canvas.clientHeight);
    }
    for (const stroke of this.strokes) {
      this.dot(stroke[0]);
      for (let i = 1; i < stroke.length; i++) {
        this.line(stroke[i - 1], stroke[i]);
      }
    }
  }

  private dot(at: Point) {
    const context = this.context();
    context.beginPath();
    context.arc(at.x, at.y, PEN_WIDTH / 2, 0, Math.PI * 2);
    context.fill();
  }

  private line(from: Point, to: Point) {
    const context = this.context();
    context.beginPath();
    context.moveTo(from.x, from.y);
    context.lineTo(to.x, to.y);
    context.stroke();
  }

  private point(event: PointerEvent): Point {
    const canvas = this.pad().nativeElement;
    const box = canvas.getBoundingClientRect();
    return {
      x: event.clientX - box.left - canvas.clientLeft,
      y: event.clientY - box.top - canvas.clientTop,
    };
  }

  private context() {
    return this.pad().nativeElement.getContext('2d')!;
  }
}
