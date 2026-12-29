import { ChangeDetectionStrategy, Component, computed, forwardRef, input, output, signal } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { FluentOption, fluentId } from '../../core/common';
import { FluentIconComponent } from '../icon/icon.component';

@Component({
  selector: 'fluent-select',
  standalone: true,
  imports: [FluentIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [{ provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => FluentSelectComponent), multi: true }],
  template: `
    <select
      [id]="inputId() ?? id"
      [disabled]="currentDisabled()"
      [required]="required()"
      [attr.name]="name()"
      [attr.aria-label]="ariaLabel()"
      [attr.aria-invalid]="invalid() || null"
      [attr.aria-required]="required() || null"
      (change)="handleChange($event)"
      (blur)="onTouched()"
    >
      @if (placeholder()) {
        <option value="" disabled [selected]="currentValue() === ''">{{ placeholder() }}</option>
      }
      @for (option of options(); track option.value) {
        <option [value]="option.value" [disabled]="option.disabled" [selected]="currentValue() === option.value">{{ option.label }}</option>
      }
    </select>
    <fluent-icon name="chevronDown" [size]="16" class="fluent-select-arrow" />
  `,
  host: { '[class]': 'classes()' },
  styles: [`
    :host {
      position: relative;
      display: inline-flex;
      align-items: center;
      box-sizing: border-box;
      min-height: 32px;
      border: var(--strokeWidthThin) solid var(--colorNeutralStroke1);
      border-bottom-color: var(--colorNeutralStrokeAccessible);
      border-radius: var(--borderRadiusMedium);
      background: var(--colorNeutralBackground1);
      color: var(--colorNeutralForeground1);
      font-family: var(--fontFamilyBase);
      font-size: var(--fontSizeBase300);
      line-height: var(--lineHeightBase300);
      transition: border-color var(--durationFaster) var(--curveEasyEase),
                  background-color var(--durationFaster) var(--curveEasyEase);
    }
    :host(:hover:where(:not(.fluent-select-disabled):not(:focus-within))) {
      border-color: var(--colorNeutralStroke1Hover);
      border-bottom-color: var(--colorNeutralStrokeAccessibleHover);
    }
    :host(:focus-within:where(:not(.fluent-select-disabled))) {
      border-color: var(--colorNeutralStroke1Pressed);
      border-bottom-color: var(--colorNeutralStrokeAccessiblePressed);
    }
    :host(.fluent-select-underline) {
      border-top-color: transparent;
      border-right-color: transparent;
      border-left-color: transparent;
      border-bottom-color: var(--colorNeutralStrokeAccessible);
      border-radius: 0;
      background: transparent;
    }
    :host(.fluent-select-underline:hover:where(:not(.fluent-select-disabled):not(:focus-within))) {
      border-top-color: transparent;
      border-right-color: transparent;
      border-left-color: transparent;
      border-bottom-color: var(--colorNeutralStrokeAccessibleHover);
    }
    :host(.fluent-select-underline:focus-within:where(:not(.fluent-select-disabled))) {
      border-top-color: transparent;
      border-right-color: transparent;
      border-left-color: transparent;
      border-bottom-color: var(--colorNeutralStrokeAccessiblePressed);
    }
    :host(.fluent-select-filled-darker) {
      border-color: transparent;
      border-bottom-color: var(--colorNeutralStrokeAccessible);
      background: var(--colorNeutralBackground3);
    }
    :host(.fluent-select-filled-lighter) {
      border-color: transparent;
      border-bottom-color: var(--colorNeutralStrokeAccessible);
      background: var(--colorNeutralBackground1);
    }
    :host(.fluent-select-filled-darker:hover:where(:not(.fluent-select-disabled):not(:focus-within))) {
      border-color: transparent;
      border-bottom-color: var(--colorNeutralStrokeAccessibleHover);
      background: var(--colorNeutralBackground3Hover);
    }
    :host(.fluent-select-filled-darker:focus-within:where(:not(.fluent-select-disabled))) {
      border-color: transparent;
      border-bottom-color: var(--colorNeutralStrokeAccessiblePressed);
      background: var(--colorNeutralBackground3Pressed);
    }
    :host(.fluent-select-filled-lighter:hover:where(:not(.fluent-select-disabled):not(:focus-within))) {
      border-color: transparent;
      border-bottom-color: var(--colorNeutralStrokeAccessibleHover);
      background: var(--colorNeutralBackground1Hover);
    }
    :host(.fluent-select-filled-lighter:focus-within:where(:not(.fluent-select-disabled))) {
      border-color: transparent;
      border-bottom-color: var(--colorNeutralStrokeAccessiblePressed);
      background: var(--colorNeutralBackground1Pressed);
    }
    :host(.fluent-select-invalid) { border-bottom-color: var(--colorPaletteRedBorder2); }
    :host(.fluent-select-invalid:hover:where(:not(.fluent-select-disabled):not(:focus-within))) {
      border-bottom-color: var(--colorPaletteRedBorder2);
    }
    :host(.fluent-select-invalid:focus-within:where(:not(.fluent-select-disabled))) {
      border-bottom-color: var(--colorPaletteRedBorder2);
    }
    :host(.fluent-select-disabled) {
      background: var(--colorNeutralBackgroundDisabled);
      border-color: var(--colorNeutralStrokeDisabled);
      color: var(--colorNeutralForegroundDisabled);
    }
    :host::after {
      content: '';
      position: absolute;
      left: -1px;
      right: -1px;
      bottom: -1px;
      height: 4px;
      border-bottom: var(--strokeWidthThick) solid var(--colorCompoundBrandStroke);
      border-radius: 0 0 var(--borderRadiusMedium) var(--borderRadiusMedium);
      transform: scaleX(0);
      transform-origin: center;
      transition: transform var(--durationFaster) var(--curveEasyEase);
      pointer-events: none;
    }
    :host(.fluent-select-underline)::after { border-radius: 0; }
    :host(:focus-within:where(:not(.fluent-select-disabled)))::after { transform: scaleX(1); }
    :host(.fluent-select-invalid)::after { border-bottom-color: var(--colorPaletteRedBorder2); }
    :host(.fluent-select-disabled)::after { display: none; }
    :host(.fluent-select-small) {
      min-height: 24px;
      font-size: var(--fontSizeBase200);
      line-height: var(--lineHeightBase200);
    }
    :host(.fluent-select-large) {
      min-height: 40px;
      font-size: var(--fontSizeBase400);
      line-height: var(--lineHeightBase400);
    }
    select {
      appearance: none;
      flex: 1;
      min-width: 0;
      height: 30px;
      border: 0;
      outline: 0;
      background: transparent;
      padding: 0 4px 0 12px;
      color: inherit;
      font: inherit;
      cursor: pointer;
    }
    :host(.fluent-select-small) select { height: 22px; padding-inline-start: var(--spacingHorizontalS); }
    :host(.fluent-select-large) select { height: 38px; padding-inline-start: var(--spacingHorizontalL); }
    :host(.fluent-select-disabled) select { cursor: not-allowed; }
    .fluent-select-arrow { pointer-events: none; padding-right: 8px; color: var(--colorNeutralForeground3); }
    :host(.fluent-select-disabled) .fluent-select-arrow { color: var(--colorNeutralForegroundDisabled); }
  `],
})
export class FluentSelectComponent implements ControlValueAccessor {
  readonly options = input<FluentOption[]>([]);
  readonly value = input('');
  readonly placeholder = input<string | undefined>(undefined);
  readonly appearance = input<'outline' | 'underline' | 'filled-darker' | 'filled-lighter'>('outline');
  readonly size = input<'small' | 'medium' | 'large'>('medium');
  readonly disabled = input(false);
  readonly invalid = input(false);
  readonly required = input(false);
  readonly name = input<string | undefined>(undefined);
  readonly ariaLabel = input<string | undefined>(undefined);
  readonly inputId = input<string | undefined>(undefined);
  readonly valueChange = output<string>();
  readonly id = fluentId('fluent-select');

  private onChange: (value: string) => void = () => {};
  private onTouched: () => void = () => {};
  private readonly cvaValue = signal<string | null>(null);
  private readonly disabledState = signal<boolean | null>(null);

  readonly currentValue = computed(() => this.cvaValue() ?? this.value());
  readonly currentDisabled = computed(() => this.disabledState() ?? this.disabled());

  readonly classes = computed(() => [
    'fluent-select',
    `fluent-select-${this.size()}`,
    `fluent-select-${this.appearance()}`,
    this.currentDisabled() ? 'fluent-select-disabled' : '',
    this.invalid() ? 'fluent-select-invalid' : '',
  ].filter(Boolean).join(' '));

  writeValue(value: string): void { this.cvaValue.set(value ?? ''); }
  registerOnChange(fn: (value: string) => void): void { this.onChange = fn; }
  registerOnTouched(fn: () => void): void { this.onTouched = fn; }
  setDisabledState(isDisabled: boolean): void { this.disabledState.set(isDisabled); }

  handleChange(event: Event): void {
    const value = (event.target as HTMLSelectElement).value;
    this.cvaValue.set(value);
    this.onChange(value);
    this.valueChange.emit(value);
  }
}
