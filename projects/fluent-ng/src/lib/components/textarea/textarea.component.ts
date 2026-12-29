import { ChangeDetectionStrategy, Component, computed, forwardRef, input, output, signal } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { fluentId } from '../../core/common';

@Component({
  selector: 'textarea[fluentTextarea], fluent-textarea',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [{ provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => FluentTextareaComponent), multi: true }],
  template: `
    <textarea
      [id]="inputId() ?? id"
      [placeholder]="placeholder()"
      [value]="currentValue()"
      [rows]="rows()"
      [disabled]="currentDisabled()"
      [readonly]="readonly()"
      [required]="required()"
      [attr.name]="name()"
      [attr.maxlength]="maxlength()"
      [attr.minlength]="minlength()"
      [attr.aria-label]="ariaLabel()"
      [attr.aria-invalid]="invalid() || null"
      [attr.aria-required]="required() || null"
      [style.resize]="resize()"
      (input)="onInput($event)"
      (blur)="onTouched()"
    ></textarea>
  `,
  host: { '[class]': 'classes()' },
  styles: [`
    :host {
      position: relative;
      display: block;
      box-sizing: border-box;
      border: var(--strokeWidthThin) solid var(--colorNeutralStroke1);
      border-bottom-color: var(--colorNeutralStrokeAccessible);
      border-radius: var(--borderRadiusMedium);
      background: var(--colorNeutralBackground1);
      color: var(--colorNeutralForeground1);
      font-family: var(--fontFamilyBase);
      font-size: var(--fontSizeBase300);
      line-height: var(--lineHeightBase300);
      transition: border-color var(--durationFaster) var(--curveEasyEase);
    }
    :host(:hover:where(:not(.fluent-textarea-disabled):not(.fluent-textarea-readonly):not(:focus-within))) {
      border-color: var(--colorNeutralStroke1Hover);
      border-bottom-color: var(--colorNeutralStrokeAccessibleHover);
    }
    :host(:focus-within:where(:not(.fluent-textarea-disabled))) {
      border-color: var(--colorNeutralStroke1Pressed);
      border-bottom-color: var(--colorNeutralStrokeAccessiblePressed);
    }
    :host(.fluent-textarea-underline) {
      border-top-color: transparent;
      border-right-color: transparent;
      border-left-color: transparent;
      border-bottom-color: var(--colorNeutralStrokeAccessible);
      border-radius: 0;
      background: transparent;
    }
    :host(.fluent-textarea-underline:hover:where(:not(.fluent-textarea-disabled):not(.fluent-textarea-readonly):not(:focus-within))) {
      border-top-color: transparent;
      border-right-color: transparent;
      border-left-color: transparent;
      border-bottom-color: var(--colorNeutralStrokeAccessibleHover);
    }
    :host(.fluent-textarea-underline:focus-within:where(:not(.fluent-textarea-disabled))) {
      border-top-color: transparent;
      border-right-color: transparent;
      border-left-color: transparent;
      border-bottom-color: var(--colorNeutralStrokeAccessiblePressed);
    }
    :host(.fluent-textarea-filled-darker) {
      border-color: transparent;
      border-bottom-color: var(--colorNeutralStrokeAccessible);
      background: var(--colorNeutralBackground3);
    }
    :host(.fluent-textarea-filled-lighter) {
      border-color: transparent;
      border-bottom-color: var(--colorNeutralStrokeAccessible);
      background: var(--colorNeutralBackground1);
    }
    :host(.fluent-textarea-filled-darker:hover:where(:not(.fluent-textarea-disabled):not(.fluent-textarea-readonly):not(:focus-within))) {
      border-color: transparent;
      border-bottom-color: var(--colorNeutralStrokeAccessibleHover);
      background: var(--colorNeutralBackground3Hover);
    }
    :host(.fluent-textarea-filled-darker:focus-within:where(:not(.fluent-textarea-disabled))) {
      border-color: transparent;
      border-bottom-color: var(--colorNeutralStrokeAccessiblePressed);
      background: var(--colorNeutralBackground3Pressed);
    }
    :host(.fluent-textarea-filled-lighter:hover:where(:not(.fluent-textarea-disabled):not(.fluent-textarea-readonly):not(:focus-within))) {
      border-color: transparent;
      border-bottom-color: var(--colorNeutralStrokeAccessibleHover);
      background: var(--colorNeutralBackground1Hover);
    }
    :host(.fluent-textarea-filled-lighter:focus-within:where(:not(.fluent-textarea-disabled))) {
      border-color: transparent;
      border-bottom-color: var(--colorNeutralStrokeAccessiblePressed);
      background: var(--colorNeutralBackground1Pressed);
    }
    :host(.fluent-textarea-invalid) { border-bottom-color: var(--colorPaletteRedBorder2); }
    :host(.fluent-textarea-invalid:hover:where(:not(.fluent-textarea-disabled):not(.fluent-textarea-readonly):not(:focus-within))) {
      border-bottom-color: var(--colorPaletteRedBorder2);
    }
    :host(.fluent-textarea-invalid:focus-within:where(:not(.fluent-textarea-disabled))) {
      border-bottom-color: var(--colorPaletteRedBorder2);
    }
    :host(.fluent-textarea-disabled) {
      background: var(--colorNeutralBackgroundDisabled);
      border-color: var(--colorNeutralStrokeDisabled);
      color: var(--colorNeutralForegroundDisabled);
    }
    :host(.fluent-textarea-disabled) textarea { cursor: not-allowed; }
    :host(.fluent-textarea-readonly) { cursor: default; }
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
    :host(.fluent-textarea-underline)::after { border-radius: 0; }
    :host(:focus-within:where(:not(.fluent-textarea-disabled)))::after { transform: scaleX(1); }
    :host(.fluent-textarea-invalid)::after { border-bottom-color: var(--colorPaletteRedBorder2); }
    :host(.fluent-textarea-disabled)::after { display: none; }
    textarea {
      display: block;
      box-sizing: border-box;
      width: 100%;
      border: 0;
      outline: 0;
      padding: var(--spacingVerticalXS) var(--spacingHorizontalM);
      background: transparent;
      color: inherit;
      font: inherit;
      line-height: var(--lineHeightBase300);
    }
    :host(.fluent-textarea-small) { font-size: var(--fontSizeBase200); line-height: var(--lineHeightBase200); }
    :host(.fluent-textarea-small) textarea { padding: var(--spacingVerticalXXS) var(--spacingHorizontalS); line-height: var(--lineHeightBase200); }
    :host(.fluent-textarea-large) { font-size: var(--fontSizeBase400); line-height: var(--lineHeightBase400); }
    :host(.fluent-textarea-large) textarea { padding: var(--spacingVerticalS) var(--spacingHorizontalL); line-height: var(--lineHeightBase400); }
    textarea::placeholder { color: var(--colorNeutralForeground4); }
  `],
})
export class FluentTextareaComponent implements ControlValueAccessor {
  readonly value = input('');
  readonly placeholder = input('');
  readonly rows = input(3);
  readonly appearance = input<'outline' | 'underline' | 'filled-darker' | 'filled-lighter'>('outline');
  readonly size = input<'small' | 'medium' | 'large'>('medium');
  readonly resize = input<'none' | 'both' | 'horizontal' | 'vertical'>('vertical');
  readonly disabled = input(false);
  readonly readonly = input(false);
  readonly invalid = input(false);
  readonly required = input(false);
  readonly name = input<string | undefined>(undefined);
  readonly maxlength = input<number | undefined>(undefined);
  readonly minlength = input<number | undefined>(undefined);
  readonly ariaLabel = input<string | undefined>(undefined);
  readonly inputId = input<string | undefined>(undefined);
  readonly valueChange = output<string>();
  readonly id = fluentId('fluent-textarea');

  private onChange: (value: string) => void = () => {};
  private onTouched: () => void = () => {};
  private readonly cvaValue = signal<string | null>(null);
  private readonly disabledState = signal<boolean | null>(null);

  readonly currentValue = computed(() => this.cvaValue() ?? this.value());
  readonly currentDisabled = computed(() => this.disabledState() ?? this.disabled());

  readonly classes = computed(() => [
    'fluent-textarea',
    `fluent-textarea-${this.size()}`,
    `fluent-textarea-${this.appearance()}`,
    this.currentDisabled() ? 'fluent-textarea-disabled' : '',
    this.readonly() ? 'fluent-textarea-readonly' : '',
    this.invalid() ? 'fluent-textarea-invalid' : '',
  ].filter(Boolean).join(' '));

  writeValue(value: string): void { this.cvaValue.set(value ?? ''); }
  registerOnChange(fn: (value: string) => void): void { this.onChange = fn; }
  registerOnTouched(fn: () => void): void { this.onTouched = fn; }
  setDisabledState(isDisabled: boolean): void { this.disabledState.set(isDisabled); }

  onInput(event: Event): void {
    const value = (event.target as HTMLTextAreaElement).value;
    this.cvaValue.set(value);
    this.onChange(value);
    this.valueChange.emit(value);
  }
}
