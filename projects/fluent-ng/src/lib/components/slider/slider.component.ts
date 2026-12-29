import { ChangeDetectionStrategy, Component, computed, forwardRef, input, output, signal } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

@Component({
  selector: 'fluent-slider',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [{ provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => FluentSliderComponent), multi: true }],
  template: `
    @if (label()) { <div class="fluent-slider-label">{{ label() }}</div> }
    <input
      type="range"
      [min]="min()"
      [max]="max()"
      [step]="step()"
      [value]="currentValue()"
      [disabled]="currentDisabled()"
      [style.--slider-percent.%]="percent()"
      [attr.aria-label]="label() || ariaLabel() || 'Slider'"
      [attr.aria-orientation]="orientation()"
      (input)="onInput($event)"
      (blur)="onTouched()"
    />
  `,
  host: { '[class]': 'classes()' },
  styles: [`
    :host { display: block; font-family: var(--fontFamilyBase); font-size: var(--fontSizeBase300); color: var(--colorNeutralForeground1); }
    .fluent-slider-label { margin-bottom: var(--spacingVerticalXS); }
    input[type="range"] {
      width: 100%; height: 4px; margin: 8px 0; appearance: none; border-radius: var(--borderRadiusCircular);
      background: linear-gradient(to right, var(--colorCompoundBrandStroke) var(--slider-percent, 0%), var(--colorNeutralStroke1) var(--slider-percent, 0%));
      outline: none; cursor: pointer;
    }
    input[type="range"]::-webkit-slider-thumb {
      appearance: none; width: 20px; height: 20px; border-radius: 50%;
      background: var(--colorCompoundBrandBackground); border: 4px solid var(--colorNeutralBackground1);
      box-shadow: 0 0 0 1px var(--colorCompoundBrandStroke);
    }
    input[type="range"]::-moz-range-thumb {
      width: 20px; height: 20px; border-radius: 50%;
      background: var(--colorCompoundBrandBackground); border: 4px solid var(--colorNeutralBackground1);
      box-shadow: 0 0 0 1px var(--colorCompoundBrandStroke);
    }
    input[type="range"]:focus-visible::-webkit-slider-thumb { outline: 2px solid var(--colorStrokeFocus2); outline-offset: 2px; }
    :host(.fluent-slider-vertical) { display: inline-flex; flex-direction: column; align-items: center; }
    :host(.fluent-slider-vertical) .fluent-slider-label { align-self: flex-start; }
    :host(.fluent-slider-vertical) input[type="range"] {
      width: 4px; height: 160px; margin: 8px;
      writing-mode: vertical-lr; direction: rtl;
      background: linear-gradient(to top, var(--colorCompoundBrandStroke) var(--slider-percent, 0%), var(--colorNeutralStroke1) var(--slider-percent, 0%));
    }
    :host(.fluent-slider-disabled) { opacity: 0.5; cursor: not-allowed; }
  `],
})
export class FluentSliderComponent implements ControlValueAccessor {
  readonly value = input(0);
  readonly min = input(0);
  readonly max = input(100);
  readonly step = input(1);
  readonly label = input<string | undefined>(undefined);
  readonly ariaLabel = input<string | undefined>(undefined);
  readonly disabled = input(false);
  readonly orientation = input<'horizontal' | 'vertical'>('horizontal');
  readonly valueChange = output<number>();

  private onChange: (value: number) => void = () => {};
  private onTouched: () => void = () => {};
  private readonly cvaValue = signal<number | null>(null);
  private readonly disabledState = signal<boolean | null>(null);

  readonly currentValue = computed(() => this.cvaValue() ?? this.value());
  readonly currentDisabled = computed(() => this.disabledState() ?? this.disabled());

  readonly percent = computed(() => {
    const span = this.max() - this.min();
    if (span <= 0) return 0;
    return Math.min(100, Math.max(0, ((this.currentValue() - this.min()) / span) * 100));
  });
  readonly classes = computed(() => [
    'fluent-slider',
    this.orientation() === 'vertical' ? 'fluent-slider-vertical' : '',
    this.currentDisabled() ? 'fluent-slider-disabled' : '',
  ].filter(Boolean).join(' '));

  writeValue(value: number): void { this.cvaValue.set(value ?? 0); }
  registerOnChange(fn: (value: number) => void): void { this.onChange = fn; }
  registerOnTouched(fn: () => void): void { this.onTouched = fn; }
  setDisabledState(isDisabled: boolean): void { this.disabledState.set(isDisabled); }

  onInput(event: Event): void {
    const value = Number((event.target as HTMLInputElement).value);
    this.cvaValue.set(value);
    this.onChange(value);
    this.valueChange.emit(value);
  }
}
