import { ChangeDetectionStrategy, Component, computed, forwardRef, input, linkedSignal, output, signal } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { fluentId } from '../../core/common';
import { FluentIconComponent } from '../icon/icon.component';

@Component({
  selector: 'fluent-checkbox',
  standalone: true,
  imports: [FluentIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [{ provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => FluentCheckboxComponent), multi: true }],
  template: `
    <span class="fluent-checkbox-box" aria-hidden="true">
      @if (currentIndeterminate()) {
        <span class="fluent-checkbox-dash"></span>
      } @else if (currentChecked()) {
        <fluent-icon name="check" [size]="12" />
      }
    </span>
    @if (label()) {
      <span class="fluent-checkbox-label">{{ label() }}</span>
    } @else {
      <span class="fluent-checkbox-label"><ng-content /></span>
    }
  `,
  host: {
    '[class]': 'classes()',
    '[attr.role]': '"checkbox"',
    '[attr.tabindex]': 'currentDisabled() ? -1 : 0',
    '[attr.aria-checked]': 'currentIndeterminate() ? "mixed" : currentChecked()',
    '[attr.aria-disabled]': 'currentDisabled() || null',
    '[attr.id]': 'id',
    '(click)': 'toggle()',
    '(keydown.space)': 'onKey($event)',
    '(keydown.enter)': 'onKey($event)',
  },
  styles: [`
    :host {
      display: inline-flex;
      align-items: center;
      gap: var(--spacingHorizontalS);
      font-family: var(--fontFamilyBase);
      font-size: var(--fontSizeBase300);
      line-height: var(--lineHeightBase300);
      color: var(--colorNeutralForeground1);
      cursor: pointer;
      user-select: none;
      vertical-align: middle;
    }
    :host(:focus-visible) .fluent-checkbox-box {
      outline: var(--strokeWidthThick) solid var(--colorStrokeFocus2);
      outline-offset: 2px;
    }
    .fluent-checkbox-box {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 18px;
      height: 18px;
      flex: none;
      border: var(--strokeWidthThick) solid var(--colorNeutralStrokeAccessible);
      border-radius: var(--borderRadiusSmall);
      background: var(--colorNeutralBackground1);
      color: var(--colorNeutralForegroundOnBrand);
      transition: background-color var(--durationFaster) var(--curveEasyEase),
                  border-color var(--durationFaster) var(--curveEasyEase);
    }
    :host(.fluent-checkbox-checked) .fluent-checkbox-box,
    :host(.fluent-checkbox-indeterminate) .fluent-checkbox-box {
      background: var(--colorCompoundBrandBackground);
      border-color: var(--colorCompoundBrandStroke);
    }
    :host(:hover:not(.fluent-checkbox-disabled)) .fluent-checkbox-box {
      border-color: var(--colorCompoundBrandStrokeHover);
    }
    .fluent-checkbox-dash { width: 10px; height: 2px; background: currentColor; border-radius: 1px; }
    :host(.fluent-checkbox-disabled) {
      color: var(--colorNeutralForegroundDisabled);
      cursor: not-allowed;
    }
    :host(.fluent-checkbox-disabled) .fluent-checkbox-box {
      background: var(--colorNeutralBackgroundDisabled);
      border-color: var(--colorNeutralStrokeDisabled);
    }
    :host(.fluent-checkbox-large) .fluent-checkbox-box { width: 20px; height: 20px; }
  `],
})
export class FluentCheckboxComponent implements ControlValueAccessor {
  readonly checked = input(false);
  readonly indeterminate = input(false);
  readonly label = input<string | undefined>(undefined);
  readonly disabled = input(false);
  readonly size = input<'medium' | 'large'>('medium');
  readonly changed = output<boolean>();
  readonly id = fluentId('fluent-checkbox');

  private onChange: (value: boolean) => void = () => {};
  private onTouched: () => void = () => {};
  private readonly cvaValue = signal<boolean | null>(null);
  private readonly disabledState = signal<boolean | null>(null);
  private readonly localIndeterminate = linkedSignal(() => this.indeterminate());

  readonly currentChecked = computed(() => this.cvaValue() ?? this.checked());
  readonly currentDisabled = computed(() => this.disabledState() ?? this.disabled());
  readonly currentIndeterminate = computed(() => this.localIndeterminate());

  readonly classes = computed(() => [
    'fluent-checkbox',
    this.currentChecked() ? 'fluent-checkbox-checked' : '',
    this.currentIndeterminate() ? 'fluent-checkbox-indeterminate' : '',
    this.currentDisabled() ? 'fluent-checkbox-disabled' : '',
    this.size() === 'large' ? 'fluent-checkbox-large' : '',
  ].filter(Boolean).join(' '));

  writeValue(value: boolean): void {
    this.cvaValue.set(Boolean(value));
    this.localIndeterminate.set(false);
  }

  registerOnChange(fn: (value: boolean) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void { this.disabledState.set(isDisabled); }

  toggle(): void {
    if (this.currentDisabled()) return;
    const next = !this.currentChecked();
    this.cvaValue.set(next);
    this.localIndeterminate.set(false);
    this.onChange(next);
    this.onTouched();
    this.changed.emit(next);
  }

  onKey(event: Event): void {
    event.preventDefault();
    this.toggle();
  }
}
