import { ChangeDetectionStrategy, Component, ElementRef, computed, forwardRef, input, output, signal, viewChild } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { fluentId } from '../../core/common';
import { FluentIconComponent } from '../icon/icon.component';

@Component({
  selector: 'input[fluentInput], fluent-input',
  standalone: true,
  imports: [FluentIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [{ provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => FluentInputComponent), multi: true }],
  template: `
    @if (prefixIcon()) {
      <span class="fluent-input-affix" aria-hidden="true">
        <fluent-icon [name]="prefixIcon()!" [size]="iconSize()" />
      </span>
    }
    <input
      #inputEl
      [attr.id]="inputId() ?? id"
      [type]="type()"
      [placeholder]="placeholder()"
      [value]="currentValue()"
      [disabled]="currentDisabled()"
      [readonly]="readonly()"
      [required]="required()"
      [attr.name]="name()"
      [attr.maxlength]="maxlength()"
      [attr.minlength]="minlength()"
      [attr.aria-label]="ariaLabel()"
      [attr.aria-invalid]="invalid() || null"
      [attr.aria-required]="required() || null"
      (input)="onInput($event)"
      (blur)="onBlur()"
    />
    @if (suffixIcon()) {
      <span class="fluent-input-affix fluent-input-suffix" aria-hidden="true">
        <fluent-icon [name]="suffixIcon()!" [size]="iconSize()" />
      </span>
    }
  `,
  host: {
    '[class]': 'classes()',
    '(click)': 'focus()',
  },
  styles: [`
    :host {
      position: relative;
      display: inline-flex;
      align-items: center;
      gap: var(--spacingHorizontalS);
      box-sizing: border-box;
      min-height: 32px;
      padding: 0 var(--spacingHorizontalM);
      border: var(--strokeWidthThin) solid var(--colorNeutralStroke1);
      border-bottom-color: var(--colorNeutralStrokeAccessible);
      border-radius: var(--borderRadiusMedium);
      background: var(--colorNeutralBackground1);
      color: var(--colorNeutralForeground1);
      font-family: var(--fontFamilyBase);
      font-size: var(--fontSizeBase300);
      line-height: var(--lineHeightBase300);
      cursor: text;
      transition: border-color var(--durationFaster) var(--curveEasyEase),
                  background-color var(--durationFaster) var(--curveEasyEase);
    }
    :host(:hover:where(:not(.fluent-input-disabled):not(.fluent-input-readonly):not(:focus-within))) {
      border-color: var(--colorNeutralStroke1Hover);
      border-bottom-color: var(--colorNeutralStrokeAccessibleHover);
    }
    :host(:focus-within:where(:not(.fluent-input-disabled))) {
      border-color: var(--colorNeutralStroke1Pressed);
      border-bottom-color: var(--colorNeutralStrokeAccessiblePressed);
    }
    :host(.fluent-input-underline) {
      border-top-color: transparent;
      border-right-color: transparent;
      border-left-color: transparent;
      border-bottom-color: var(--colorNeutralStrokeAccessible);
      border-radius: 0;
      background: transparent;
    }
    :host(.fluent-input-underline:hover:where(:not(.fluent-input-disabled):not(.fluent-input-readonly):not(:focus-within))) {
      border-top-color: transparent;
      border-right-color: transparent;
      border-left-color: transparent;
      border-bottom-color: var(--colorNeutralStrokeAccessibleHover);
    }
    :host(.fluent-input-underline:focus-within:where(:not(.fluent-input-disabled))) {
      border-top-color: transparent;
      border-right-color: transparent;
      border-left-color: transparent;
      border-bottom-color: var(--colorNeutralStrokeAccessiblePressed);
    }
    :host(.fluent-input-filled-darker) {
      border-color: transparent;
      border-bottom-color: var(--colorNeutralStrokeAccessible);
      background: var(--colorNeutralBackground3);
    }
    :host(.fluent-input-filled-lighter) {
      border-color: transparent;
      border-bottom-color: var(--colorNeutralStrokeAccessible);
      background: var(--colorNeutralBackground1);
    }
    :host(.fluent-input-filled-darker:hover:where(:not(.fluent-input-disabled):not(.fluent-input-readonly):not(:focus-within))) {
      border-color: transparent;
      border-bottom-color: var(--colorNeutralStrokeAccessibleHover);
      background: var(--colorNeutralBackground3Hover);
    }
    :host(.fluent-input-filled-darker:focus-within:where(:not(.fluent-input-disabled))) {
      border-color: transparent;
      border-bottom-color: var(--colorNeutralStrokeAccessiblePressed);
      background: var(--colorNeutralBackground3Pressed);
    }
    :host(.fluent-input-filled-lighter:hover:where(:not(.fluent-input-disabled):not(.fluent-input-readonly):not(:focus-within))) {
      border-color: transparent;
      border-bottom-color: var(--colorNeutralStrokeAccessibleHover);
      background: var(--colorNeutralBackground1Hover);
    }
    :host(.fluent-input-filled-lighter:focus-within:where(:not(.fluent-input-disabled))) {
      border-color: transparent;
      border-bottom-color: var(--colorNeutralStrokeAccessiblePressed);
      background: var(--colorNeutralBackground1Pressed);
    }
    :host(.fluent-input-invalid) {
      border-bottom-color: var(--colorPaletteRedBorder2);
    }
    :host(.fluent-input-invalid:hover:where(:not(.fluent-input-disabled):not(.fluent-input-readonly):not(:focus-within))) {
      border-bottom-color: var(--colorPaletteRedBorder2);
    }
    :host(.fluent-input-invalid:focus-within:where(:not(.fluent-input-disabled))) {
      border-bottom-color: var(--colorPaletteRedBorder2);
    }
    :host(.fluent-input-disabled) {
      background: var(--colorNeutralBackgroundDisabled);
      border-color: var(--colorNeutralStrokeDisabled);
      color: var(--colorNeutralForegroundDisabled);
      cursor: not-allowed;
    }
    :host(.fluent-input-readonly) { cursor: default; }
    :host(.fluent-input-small) {
      min-height: 24px;
      padding: 0 var(--spacingHorizontalS);
      font-size: var(--fontSizeBase200);
      line-height: var(--lineHeightBase200);
    }
    :host(.fluent-input-large) {
      min-height: 40px;
      padding: 0 var(--spacingHorizontalL);
      font-size: var(--fontSizeBase400);
      line-height: var(--lineHeightBase400);
    }
    input {
      flex: 1 1 auto;
      min-width: 0;
      width: 100%;
      height: 30px;
      margin: 0;
      border: 0;
      outline: 0;
      padding: 0;
      background: transparent;
      color: inherit;
      font: inherit;
      line-height: var(--lineHeightBase300);
    }
    :host(.fluent-input-small) input { height: 22px; line-height: var(--lineHeightBase200); }
    :host(.fluent-input-large) input { height: 38px; line-height: var(--lineHeightBase400); }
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
    :host(.fluent-input-underline)::after { border-radius: 0; }
    :host(:focus-within:where(:not(.fluent-input-disabled)))::after { transform: scaleX(1); }
    :host(.fluent-input-invalid)::after { border-bottom-color: var(--colorPaletteRedBorder2); }
    :host(.fluent-input-disabled)::after { display: none; }
    input::placeholder { color: var(--colorNeutralForeground4); }
    .fluent-input-affix { flex: none; color: var(--colorNeutralForeground3); display: inline-flex; align-items: center; font-size: 0; }
    .fluent-input-suffix { order: 2; }
    :host(.fluent-input-disabled) .fluent-input-affix { color: var(--colorNeutralForegroundDisabled); }
  `],
})
export class FluentInputComponent implements ControlValueAccessor {
  private readonly inputEl = viewChild<ElementRef<HTMLInputElement>>('inputEl');

  readonly value = input('');
  readonly type = input<'text' | 'email' | 'password' | 'number' | 'tel' | 'url' | 'date' | 'time'>('text');
  readonly appearance = input<'outline' | 'underline' | 'filled-darker' | 'filled-lighter'>('outline');
  readonly placeholder = input('');
  readonly disabled = input(false);
  readonly readonly = input(false);
  readonly invalid = input(false);
  readonly required = input(false);
  readonly name = input<string | undefined>(undefined);
  readonly inputId = input<string | undefined>(undefined);
  readonly size = input<'small' | 'medium' | 'large'>('medium');
  readonly maxlength = input<number | undefined>(undefined);
  readonly minlength = input<number | undefined>(undefined);
  readonly ariaLabel = input<string | undefined>(undefined);
  readonly prefixIcon = input<string | undefined>(undefined);
  readonly suffixIcon = input<string | undefined>(undefined);
  readonly valueChange = output<string>();
  readonly id = fluentId('fluent-input');

  private onChange: (value: string) => void = () => {};
  private onTouched: () => void = () => {};
  private readonly cvaValue = signal<string | null>(null);
  private readonly disabledState = signal<boolean | null>(null);

  readonly currentValue = computed(() => this.cvaValue() ?? this.value());
  readonly currentDisabled = computed(() => this.disabledState() ?? this.disabled());
  readonly iconSize = computed(() => this.size() === 'small' ? 16 : this.size() === 'large' ? 24 : 20);

  readonly classes = computed(() => [
    'fluent-input',
    `fluent-input-${this.size()}`,
    `fluent-input-${this.appearance()}`,
    this.currentDisabled() ? 'fluent-input-disabled' : '',
    this.readonly() ? 'fluent-input-readonly' : '',
    this.invalid() ? 'fluent-input-invalid' : '',
  ].filter(Boolean).join(' '));

  writeValue(value: string): void { this.cvaValue.set(value ?? ''); }
  registerOnChange(fn: (value: string) => void): void { this.onChange = fn; }
  registerOnTouched(fn: () => void): void { this.onTouched = fn; }
  setDisabledState(isDisabled: boolean): void { this.disabledState.set(isDisabled); }

  onInput(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.cvaValue.set(value);
    this.onChange(value);
    this.valueChange.emit(value);
  }

  onBlur(): void { this.onTouched(); }

  focus(): void { this.inputEl()?.nativeElement.focus(); }
}
