import { ChangeDetectionStrategy, Component, ElementRef, computed, forwardRef, input, output, signal, viewChild } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { fluentId } from '../../core/common';
import { FluentButtonComponent } from '../button/button.component';
import { FluentIconComponent } from '../icon/icon.component';

@Component({
  selector: 'fluent-searchbox',
  standalone: true,
  imports: [FluentButtonComponent, FluentIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [{ provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => FluentSearchboxComponent), multi: true }],
  template: `
    <fluent-icon name="search" [size]="iconSize()" class="fluent-searchbox-icon" />
    <input
      #inputEl
      [id]="inputId() ?? id"
      type="search"
      [value]="currentValue()"
      [placeholder]="placeholder()"
      [disabled]="currentDisabled()"
      [attr.name]="name()"
      [attr.aria-label]="ariaLabel() || placeholder() || 'Search'"
      (input)="onInput($event)"
      (keydown.enter)="onEnter()"
      (blur)="onTouched()"
    />
    @if (currentValue() && !currentDisabled()) {
      <fluent-button appearance="transparent" size="small" icon="close" ariaLabel="Clear search" (clicked)="clear()" />
    }
  `,
  host: { '[class]': 'classes()' },
  styles: [`
    :host {
      position: relative;
      display: inline-flex;
      align-items: center;
      gap: var(--spacingHorizontalS);
      box-sizing: border-box;
      min-height: 32px;
      padding: 0 var(--spacingHorizontalS) 0 var(--spacingHorizontalM);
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
    :host(:hover:where(:not(.fluent-searchbox-disabled):not(:focus-within))) {
      border-color: var(--colorNeutralStroke1Hover);
      border-bottom-color: var(--colorNeutralStrokeAccessibleHover);
    }
    :host(:focus-within:where(:not(.fluent-searchbox-disabled))) {
      border-color: var(--colorNeutralStroke1Pressed);
      border-bottom-color: var(--colorNeutralStrokeAccessiblePressed);
    }
    :host(.fluent-searchbox-underline) {
      border-top-color: transparent;
      border-right-color: transparent;
      border-left-color: transparent;
      border-bottom-color: var(--colorNeutralStrokeAccessible);
      border-radius: 0;
      background: transparent;
    }
    :host(.fluent-searchbox-underline:hover:where(:not(.fluent-searchbox-disabled):not(:focus-within))) {
      border-top-color: transparent;
      border-right-color: transparent;
      border-left-color: transparent;
      border-bottom-color: var(--colorNeutralStrokeAccessibleHover);
    }
    :host(.fluent-searchbox-underline:focus-within:where(:not(.fluent-searchbox-disabled))) {
      border-top-color: transparent;
      border-right-color: transparent;
      border-left-color: transparent;
      border-bottom-color: var(--colorNeutralStrokeAccessiblePressed);
    }
    :host(.fluent-searchbox-filled-darker) {
      border-color: transparent;
      border-bottom-color: var(--colorNeutralStrokeAccessible);
      background: var(--colorNeutralBackground3);
    }
    :host(.fluent-searchbox-filled-lighter) {
      border-color: transparent;
      border-bottom-color: var(--colorNeutralStrokeAccessible);
      background: var(--colorNeutralBackground1);
    }
    :host(.fluent-searchbox-filled-darker:hover:where(:not(.fluent-searchbox-disabled):not(:focus-within))) {
      border-color: transparent;
      border-bottom-color: var(--colorNeutralStrokeAccessibleHover);
      background: var(--colorNeutralBackground3Hover);
    }
    :host(.fluent-searchbox-filled-darker:focus-within:where(:not(.fluent-searchbox-disabled))) {
      border-color: transparent;
      border-bottom-color: var(--colorNeutralStrokeAccessiblePressed);
      background: var(--colorNeutralBackground3Pressed);
    }
    :host(.fluent-searchbox-filled-lighter:hover:where(:not(.fluent-searchbox-disabled):not(:focus-within))) {
      border-color: transparent;
      border-bottom-color: var(--colorNeutralStrokeAccessibleHover);
      background: var(--colorNeutralBackground1Hover);
    }
    :host(.fluent-searchbox-filled-lighter:focus-within:where(:not(.fluent-searchbox-disabled))) {
      border-color: transparent;
      border-bottom-color: var(--colorNeutralStrokeAccessiblePressed);
      background: var(--colorNeutralBackground1Pressed);
    }
    :host(.fluent-searchbox-disabled) {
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
    :host(.fluent-searchbox-underline)::after { border-radius: 0; }
    :host(:focus-within:where(:not(.fluent-searchbox-disabled)))::after { transform: scaleX(1); }
    :host(.fluent-searchbox-disabled)::after { display: none; }
    :host(.fluent-searchbox-small) {
      min-height: 24px;
      padding-inline-start: var(--spacingHorizontalS);
      font-size: var(--fontSizeBase200);
      line-height: var(--lineHeightBase200);
    }
    :host(.fluent-searchbox-large) {
      min-height: 40px;
      padding-inline-start: var(--spacingHorizontalL);
      font-size: var(--fontSizeBase400);
      line-height: var(--lineHeightBase400);
    }
    input { flex: 1; min-width: 0; height: 30px; border: 0; outline: 0; background: transparent; color: inherit; font: inherit; padding: 0; }
    :host(.fluent-searchbox-small) input { height: 22px; }
    :host(.fluent-searchbox-large) input { height: 38px; }
    input::-webkit-search-cancel-button { display: none; }
    input::placeholder { color: var(--colorNeutralForeground4); }
    .fluent-searchbox-icon { color: var(--colorNeutralForeground3); }
    :host(.fluent-searchbox-disabled) .fluent-searchbox-icon { color: var(--colorNeutralForegroundDisabled); }
  `],
})
export class FluentSearchboxComponent implements ControlValueAccessor {
  private readonly inputEl = viewChild<ElementRef<HTMLInputElement>>('inputEl');

  readonly value = input('');
  readonly placeholder = input('Search');
  readonly disabled = input(false);
  readonly appearance = input<'outline' | 'underline' | 'filled-darker' | 'filled-lighter' | 'filled' | 'underlined'>('outline');
  readonly size = input<'small' | 'medium' | 'large'>('medium');
  readonly name = input<string | undefined>(undefined);
  readonly ariaLabel = input<string | undefined>(undefined);
  readonly inputId = input<string | undefined>(undefined);
  readonly valueChange = output<string>();
  readonly searched = output<string>();
  readonly id = fluentId('fluent-searchbox');

  private onChange: (value: string) => void = () => {};
  private onTouched: () => void = () => {};
  private readonly cvaValue = signal<string | null>(null);
  private readonly disabledState = signal<boolean | null>(null);

  readonly currentValue = computed(() => this.cvaValue() ?? this.value());
  readonly currentDisabled = computed(() => this.disabledState() ?? this.disabled());
  readonly iconSize = computed(() => this.size() === 'large' ? 20 : 16);
  readonly normalizedAppearance = computed(() => {
    const appearance = this.appearance();
    return appearance === 'filled' ? 'filled-lighter' : appearance === 'underlined' ? 'underline' : appearance;
  });

  readonly classes = computed(() => [
    'fluent-searchbox',
    `fluent-searchbox-${this.size()}`,
    `fluent-searchbox-${this.normalizedAppearance()}`,
    this.currentDisabled() ? 'fluent-searchbox-disabled' : '',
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

  clear(): void {
    if (this.currentDisabled()) return;
    this.cvaValue.set('');
    this.onChange('');
    this.valueChange.emit('');
    queueMicrotask(() => this.inputEl()?.nativeElement.focus());
  }

  onEnter(): void {
    this.searched.emit(this.currentValue());
  }
}
