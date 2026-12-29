import { ChangeDetectionStrategy, Component, computed, forwardRef, input, output, signal } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { fluentId } from '../../core/common';

@Component({
  selector: 'fluent-switch',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [{ provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => FluentSwitchComponent), multi: true }],
  template: `
    <span class="fluent-switch-track" aria-hidden="true">
      <span class="fluent-switch-thumb"></span>
    </span>
    @if (label()) {
      <span class="fluent-switch-label">{{ label() }}</span>
    } @else {
      <span class="fluent-switch-label"><ng-content /></span>
    }
  `,
  host: {
    '[class]': 'classes()',
    '[attr.role]': '"switch"',
    '[attr.tabindex]': 'currentDisabled() ? -1 : 0',
    '[attr.aria-checked]': 'currentChecked()',
    '[attr.aria-disabled]': 'currentDisabled() || null',
    '[attr.id]': 'id',
    '(click)': 'toggle()',
    '(keydown.space)': 'onKey($event)',
  },
  styles: [`
    :host {
      display: inline-flex;
      align-items: center;
      gap: var(--spacingHorizontalS);
      font-family: var(--fontFamilyBase);
      font-size: var(--fontSizeBase300);
      color: var(--colorNeutralForeground1);
      cursor: pointer;
      user-select: none;
    }
    .fluent-switch-track {
      position: relative;
      display: inline-flex;
      align-items: center;
      width: 40px;
      height: 20px;
      flex: none;
      border-radius: var(--borderRadiusCircular);
      border: var(--strokeWidthThick) solid var(--colorNeutralStrokeAccessible);
      background: var(--colorNeutralBackground1);
      transition: background-color var(--durationFaster) var(--curveEasyEase),
                  border-color var(--durationFaster) var(--curveEasyEase);
    }
    .fluent-switch-thumb {
      position: absolute;
      left: 2px;
      width: 12px;
      height: 12px;
      border-radius: 50%;
      background: var(--colorNeutralStrokeAccessible);
      transition: transform var(--durationFaster) var(--curveEasyEase),
                  background-color var(--durationFaster) var(--curveEasyEase);
    }
    :host(.fluent-switch-checked) .fluent-switch-track {
      background: var(--colorCompoundBrandBackground);
      border-color: var(--colorCompoundBrandStroke);
    }
    :host(.fluent-switch-checked) .fluent-switch-thumb {
      transform: translateX(20px);
      background: var(--colorNeutralForegroundOnBrand);
    }
    :host(:focus-visible) .fluent-switch-track {
      outline: var(--strokeWidthThick) solid var(--colorStrokeFocus2);
      outline-offset: 2px;
    }
    :host(.fluent-switch-disabled) { cursor: not-allowed; color: var(--colorNeutralForegroundDisabled); }
    :host(.fluent-switch-disabled) .fluent-switch-track {
      border-color: var(--colorNeutralStrokeDisabled);
      background: var(--colorNeutralBackgroundDisabled);
    }
    :host(.fluent-switch-disabled) .fluent-switch-thumb { background: var(--colorNeutralStrokeDisabled); }
    :host(.fluent-switch-disabled.fluent-switch-checked) .fluent-switch-track {
      background: var(--colorNeutralBackgroundDisabled);
    }
    :host(.fluent-switch-label-before) .fluent-switch-label { order: -1; }
  `],
})
export class FluentSwitchComponent implements ControlValueAccessor {
  readonly checked = input(false);
  readonly label = input<string | undefined>(undefined);
  readonly disabled = input(false);
  readonly labelPosition = input<'before' | 'after'>('after');
  readonly changed = output<boolean>();
  readonly id = fluentId('fluent-switch');

  private onChange: (value: boolean) => void = () => {};
  private onTouched: () => void = () => {};
  private readonly cvaValue = signal<boolean | null>(null);
  private readonly disabledState = signal<boolean | null>(null);

  readonly currentChecked = computed(() => this.cvaValue() ?? this.checked());
  readonly currentDisabled = computed(() => this.disabledState() ?? this.disabled());

  readonly classes = computed(() => [
    'fluent-switch',
    this.currentChecked() ? 'fluent-switch-checked' : '',
    this.currentDisabled() ? 'fluent-switch-disabled' : '',
    this.labelPosition() === 'before' ? 'fluent-switch-label-before' : '',
  ].filter(Boolean).join(' '));

  writeValue(value: boolean): void {
    this.cvaValue.set(Boolean(value));
  }
  registerOnChange(fn: (value: boolean) => void): void { this.onChange = fn; }
  registerOnTouched(fn: () => void): void { this.onTouched = fn; }
  setDisabledState(isDisabled: boolean): void { this.disabledState.set(isDisabled); }

  toggle(): void {
    if (this.currentDisabled()) return;
    const next = !this.currentChecked();
    this.cvaValue.set(next);
    this.onChange(next);
    this.onTouched();
    this.changed.emit(next);
  }

  onKey(event: Event): void {
    event.preventDefault();
    this.toggle();
  }
}
