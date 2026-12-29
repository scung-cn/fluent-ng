import { ChangeDetectionStrategy, Component, ElementRef, computed, forwardRef, inject, input, output, signal } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { FluentIconComponent } from '../icon/icon.component';

@Component({
  selector: 'fluent-rating',
  standalone: true,
  imports: [FluentIconComponent],
  providers: [{ provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => FluentRatingComponent), multi: true }],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="fluent-rating-stars" role="radiogroup" [attr.aria-label]="label() || 'Rating'">
      @for (star of stars(); track star) {
        <button
          type="button"
          role="radio"
          class="fluent-rating-star"
          [class.fluent-rating-star-filled]="star <= displayValue()"
          [attr.data-star]="star"
          [attr.aria-label]="star + ' stars'"
          [attr.aria-checked]="currentValue() === star"
          [tabindex]="tabIndex(star)"
          [disabled]="readonly() || currentDisabled()"
          (click)="select(star)"
          (keydown)="onKeydown($event, star)"
          (mouseenter)="hover.set(star)"
          (mouseleave)="hover.set(0)"
        >
          <fluent-icon [name]="star <= displayValue() ? 'starFilled' : 'star'" [size]="size()" />
        </button>
      }
    </div>
  `,
  host: { '[class]': 'classes()' },
  styles: [`
    :host { display: inline-flex; font-family: var(--fontFamilyBase); color: var(--colorNeutralStroke1); }
    .fluent-rating-stars { display: inline-flex; }
    .fluent-rating-star { border: 0; background: transparent; padding: 2px; cursor: pointer; color: inherit; font-size: 0; }
    .fluent-rating-star-filled { color: var(--colorPaletteYellowBackground3); }
    .fluent-rating-star:disabled { cursor: default; }
    .fluent-rating-star:focus-visible { outline: 2px solid var(--colorStrokeFocus2); outline-offset: 1px; }
  `],
})
export class FluentRatingComponent implements ControlValueAccessor {
  private readonly host = inject(ElementRef<HTMLElement>);

  readonly value = input(0);
  readonly max = input(5);
  readonly size = input(20);
  readonly label = input<string | undefined>(undefined);
  readonly readonly = input(false);
  readonly disabled = input(false);
  readonly valueChange = output<number>();

  private readonly cvaValue = signal<number | null>(null);
  private readonly disabledState = signal<boolean | null>(null);
  private onChange: (value: number) => void = () => {};
  private onTouched: () => void = () => {};

  readonly currentValue = computed(() => this.cvaValue() ?? this.value());
  readonly currentDisabled = computed(() => this.disabledState() ?? this.disabled());
  readonly hover = signal(0);
  readonly stars = computed(() => Array.from({ length: this.max() }, (_, index) => index + 1));
  readonly displayValue = computed(() => (this.readonly() || this.currentDisabled()) ? this.currentValue() : (this.hover() || this.currentValue()));
  readonly classes = computed(() => `fluent-rating${this.currentDisabled() ? ' fluent-rating-disabled' : ''}`);

  writeValue(value: number): void { this.cvaValue.set(value ?? 0); }
  registerOnChange(fn: (value: number) => void): void { this.onChange = fn; }
  registerOnTouched(fn: () => void): void { this.onTouched = fn; }
  setDisabledState(isDisabled: boolean): void { this.disabledState.set(isDisabled); }

  select(star: number): void {
    if (this.readonly() || this.currentDisabled()) return;
    this.commit(this.currentValue() === star ? 0 : star);
  }

  private commit(next: number): void {
    this.cvaValue.set(next);
    this.onChange(next);
    this.onTouched();
    this.valueChange.emit(next);
  }

  onKeydown(event: KeyboardEvent, star: number): void {
    if (this.readonly() || this.currentDisabled()) return;
    let next: number | null = null;
    if (event.key === 'ArrowRight' || event.key === 'ArrowUp') next = Math.min(this.max(), star + 1);
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') next = Math.max(1, star - 1);
    else if (event.key === 'Home') next = 1;
    else if (event.key === 'End') next = this.max();
    if (next === null) return;
    event.preventDefault();
    this.commit(next);
    queueMicrotask(() => (this.host.nativeElement.querySelector(`[data-star="${next}"]`) as HTMLElement | null)?.focus());
  }

  tabIndex(star: number): number {
    const selected = this.currentValue();
    const active = selected >= 1 && selected <= this.max() ? selected : 1;
    return star === active ? 0 : -1;
  }
}
