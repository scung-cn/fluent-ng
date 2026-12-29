import { ChangeDetectionStrategy, Component, computed, forwardRef, input, output, signal } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { FluentOption, fluentId } from '../../core/common';

@Component({
  selector: 'fluent-radio-group',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [{ provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => FluentRadioGroupComponent), multi: true }],
  template: `
    @if (label()) {
      <div class="fluent-radio-group-label">{{ label() }}</div>
    }
    <div class="fluent-radio-group-items" role="radiogroup" [attr.aria-label]="label() || ariaLabel()">
      @for (option of options(); track option.value) {
        <label class="fluent-radio" [class.fluent-radio-disabled]="option.disabled || currentDisabled()" [class.fluent-radio-checked]="currentValue() === option.value">
          <input
            type="radio"
            [name]="name"
            [value]="option.value"
            [checked]="currentValue() === option.value"
            [disabled]="option.disabled || currentDisabled()"
            (change)="select(option.value)"
          />
          <span class="fluent-radio-circle" aria-hidden="true"></span>
          <span>{{ option.label }}</span>
        </label>
      }
    </div>
  `,
  host: { '[class]': 'classes()' },
  styles: [`
    :host { display: inline-block; font-family: var(--fontFamilyBase); font-size: var(--fontSizeBase300); color: var(--colorNeutralForeground1); }
    :host(.fluent-radio-group-horizontal) .fluent-radio-group-items { display: flex; gap: var(--spacingHorizontalL); }
    :host(.fluent-radio-group-vertical) .fluent-radio-group-items { display: flex; flex-direction: column; gap: var(--spacingVerticalS); }
    .fluent-radio-group-label { font-weight: var(--fontWeightSemibold); margin-bottom: var(--spacingVerticalXS); }
    .fluent-radio { display: inline-flex; align-items: center; gap: var(--spacingHorizontalS); cursor: pointer; }
    .fluent-radio input { position: absolute; opacity: 0; width: 0; height: 0; }
    .fluent-radio-circle {
      display: inline-flex; align-items: center; justify-content: center;
      width: 18px; height: 18px; flex: none; border-radius: 50%;
      border: var(--strokeWidthThick) solid var(--colorNeutralStrokeAccessible);
      background: var(--colorNeutralBackground1);
    }
    .fluent-radio-circle::after {
      content: ''; width: 8px; height: 8px; border-radius: 50%; background: transparent;
    }
    .fluent-radio-checked .fluent-radio-circle { border-color: var(--colorCompoundBrandStroke); }
    .fluent-radio-checked .fluent-radio-circle::after { background: var(--colorCompoundBrandStroke); }
    .fluent-radio input:focus-visible + .fluent-radio-circle {
      outline: var(--strokeWidthThick) solid var(--colorStrokeFocus2); outline-offset: 2px;
    }
    .fluent-radio-disabled { color: var(--colorNeutralForegroundDisabled); cursor: not-allowed; }
    .fluent-radio-disabled .fluent-radio-circle { border-color: var(--colorNeutralStrokeDisabled); background: var(--colorNeutralBackgroundDisabled); }
  `],
})
export class FluentRadioGroupComponent implements ControlValueAccessor {
  readonly options = input<FluentOption[]>([]);
  readonly value = input<string>('');
  readonly label = input<string | undefined>(undefined);
  readonly ariaLabel = input<string | undefined>(undefined);
  readonly orientation = input<'vertical' | 'horizontal'>('vertical');
  readonly disabled = input(false);
  readonly changed = output<string>();
  readonly name = fluentId('fluent-radio');

  private onChange: (value: string) => void = () => {};
  private onTouched: () => void = () => {};
  private readonly cvaValue = signal<string | null>(null);
  private readonly disabledState = signal<boolean | null>(null);

  readonly currentValue = computed(() => this.cvaValue() ?? this.value());
  readonly currentDisabled = computed(() => this.disabledState() ?? this.disabled());

  readonly classes = computed(() => `fluent-radio-group fluent-radio-group-${this.orientation()}`);

  writeValue(value: string): void { this.cvaValue.set(value ?? ''); }
  registerOnChange(fn: (value: string) => void): void { this.onChange = fn; }
  registerOnTouched(fn: () => void): void { this.onTouched = fn; }
  setDisabledState(isDisabled: boolean): void { this.disabledState.set(isDisabled); }

  select(value: string): void {
    if (this.currentDisabled()) return;
    this.cvaValue.set(value);
    this.onChange(value);
    this.onTouched();
    this.changed.emit(value);
  }
}
