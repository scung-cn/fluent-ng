import { ChangeDetectionStrategy, Component, computed, forwardRef, input, output, signal } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { fluentId } from '../../core/common';
import { FluentButtonComponent } from '../button/button.component';

@Component({
  selector: 'fluent-spin-button',
  standalone: true,
  imports: [FluentButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [{ provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => FluentSpinButtonComponent), multi: true }],
  template: `
    <input
      type="text"
      role="spinbutton"
      inputmode="decimal"
      [id]="inputId() ?? id"
      [value]="displayValue()"
      [disabled]="currentDisabled()"
      [attr.name]="name()"
      [attr.aria-label]="ariaLabel()"
      [attr.aria-valuenow]="currentValue()"
      [attr.aria-valuemin]="min()"
      [attr.aria-valuemax]="max()"
      (change)="onInput($event)"
      (keydown)="onKeydown($event)"
      (blur)="onTouched()"
    />
    <fluent-button appearance="subtle" [size]="buttonSize()" icon="chevronUp" ariaLabel="Increase" [disabled]="currentDisabled() || currentValue() >= max()" (clicked)="step(1)" />
    <fluent-button appearance="subtle" [size]="buttonSize()" icon="chevronDown" ariaLabel="Decrease" [disabled]="currentDisabled() || currentValue() <= min()" (clicked)="step(-1)" />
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
    :host(:hover:where(:not(.fluent-spin-button-disabled):not(:focus-within))) {
      border-color: var(--colorNeutralStroke1Hover);
      border-bottom-color: var(--colorNeutralStrokeAccessibleHover);
    }
    :host(:focus-within:where(:not(.fluent-spin-button-disabled))) {
      border-color: var(--colorNeutralStroke1Pressed);
      border-bottom-color: var(--colorNeutralStrokeAccessiblePressed);
    }
    :host(.fluent-spin-button-underline) {
      border-top-color: transparent;
      border-right-color: transparent;
      border-left-color: transparent;
      border-bottom-color: var(--colorNeutralStrokeAccessible);
      border-radius: 0;
      background: transparent;
    }
    :host(.fluent-spin-button-filled-darker) {
      border-color: transparent;
      border-bottom-color: var(--colorNeutralStrokeAccessible);
      background: var(--colorNeutralBackground3);
    }
    :host(.fluent-spin-button-filled-lighter) {
      border-color: transparent;
      border-bottom-color: var(--colorNeutralStrokeAccessible);
      background: var(--colorNeutralBackground1);
    }
    :host(.fluent-spin-button-filled-darker:focus-within:where(:not(.fluent-spin-button-disabled))) {
      border-color: transparent;
      border-bottom-color: var(--colorNeutralStrokeAccessiblePressed);
      background: var(--colorNeutralBackground3Pressed);
    }
    :host(.fluent-spin-button-filled-lighter:focus-within:where(:not(.fluent-spin-button-disabled))) {
      border-color: transparent;
      border-bottom-color: var(--colorNeutralStrokeAccessiblePressed);
      background: var(--colorNeutralBackground1Pressed);
    }
    :host(.fluent-spin-button-disabled) {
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
    :host(.fluent-spin-button-underline)::after { border-radius: 0; }
    :host(:focus-within:where(:not(.fluent-spin-button-disabled)))::after { transform: scaleX(1); }
    :host(.fluent-spin-button-disabled)::after { display: none; }
    :host(.fluent-spin-button-small) { min-height: 24px; font-size: var(--fontSizeBase200); }
    :host(.fluent-spin-button-large) { min-height: 40px; font-size: var(--fontSizeBase400); }
    input { width: 64px; height: 30px; border: 0; outline: 0; background: transparent; padding: 0 8px; text-align: center; font: inherit; color: inherit; }
    :host(.fluent-spin-button-small) input { width: 56px; height: 22px; }
    :host(.fluent-spin-button-large) input { width: 72px; height: 38px; }
  `],
})
export class FluentSpinButtonComponent implements ControlValueAccessor {
  readonly value = input(0);
  readonly min = input(0);
  readonly max = input(100);
  readonly stepSize = input(1);
  readonly appearance = input<'outline' | 'underline' | 'filled-darker' | 'filled-lighter'>('outline');
  readonly size = input<'small' | 'medium' | 'large'>('medium');
  readonly disabled = input(false);
  readonly name = input<string | undefined>(undefined);
  readonly ariaLabel = input<string | undefined>(undefined);
  readonly inputId = input<string | undefined>(undefined);
  readonly valueChange = output<number>();
  readonly id = fluentId('fluent-spin-button');

  private onChange: (value: number) => void = () => {};
  private onTouched: () => void = () => {};
  private readonly cvaValue = signal<number | null>(null);
  private readonly disabledState = signal<boolean | null>(null);

  readonly currentValue = computed(() => this.cvaValue() ?? this.value());
  readonly displayValue = computed(() => String(this.currentValue()));
  readonly buttonSize = computed(() => this.size() === 'large' ? 'medium' : 'small');
  readonly classes = computed(() => [
    'fluent-spin-button',
    `fluent-spin-button-${this.size()}`,
    `fluent-spin-button-${this.appearance()}`,
    this.currentDisabled() ? 'fluent-spin-button-disabled' : '',
  ].filter(Boolean).join(' '));
  readonly currentDisabled = computed(() => this.disabledState() ?? this.disabled());

  writeValue(value: number): void { this.cvaValue.set(value ?? 0); }
  registerOnChange(fn: (value: number) => void): void { this.onChange = fn; }
  registerOnTouched(fn: () => void): void { this.onTouched = fn; }
  setDisabledState(isDisabled: boolean): void { this.disabledState.set(isDisabled); }

  step(direction: number): void {
    if (this.currentDisabled()) return;
    const next = Math.min(this.max(), Math.max(this.min(), this.currentValue() + direction * this.stepSize()));
    this.cvaValue.set(next);
    this.onChange(next);
    this.valueChange.emit(next);
  }

  onInput(event: Event): void {
    const parsed = Number((event.target as HTMLInputElement).value);
    if (!Number.isFinite(parsed)) return;
    const next = Math.min(this.max(), Math.max(this.min(), parsed));
    this.commit(next);
  }

  onKeydown(event: KeyboardEvent): void {
    if (this.currentDisabled()) return;
    let next: number | null = null;
    if (event.key === 'ArrowUp') next = this.currentValue() + this.stepSize();
    else if (event.key === 'ArrowDown') next = this.currentValue() - this.stepSize();
    else if (event.key === 'Home') next = this.min();
    else if (event.key === 'End') next = this.max();
    if (next === null) return;
    event.preventDefault();
    this.commit(Math.min(this.max(), Math.max(this.min(), next)));
  }

  private commit(next: number): void {
    this.cvaValue.set(next);
    this.onChange(next);
    this.valueChange.emit(next);
  }
}
