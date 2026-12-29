import { ChangeDetectionStrategy, Component, ElementRef, computed, forwardRef, input, output, signal, viewChild } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { FluentOption, fluentId } from '../../core/common';
import { FluentButtonComponent } from '../button/button.component';

@Component({
  selector: 'fluent-combobox',
  standalone: true,
  imports: [FluentButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [{ provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => FluentComboboxComponent), multi: true }],
  template: `
    <div class="fluent-combobox-input-wrap">
      <input
        #inputEl
        [id]="inputId() ?? id"
        [value]="query()"
        [placeholder]="placeholder()"
        [disabled]="currentDisabled()"
        [attr.name]="name()"
        [attr.aria-label]="ariaLabel()"
        [attr.aria-expanded]="open()"
        [attr.aria-controls]="listboxId"
        [attr.aria-activedescendant]="activeIndex() >= 0 ? listboxId + '-' + activeIndex() : null"
        role="combobox"
        aria-autocomplete="list"
        (input)="onQuery($event)"
        (focus)="openList()"
        (keydown)="onKeydown($event)"
      />
      <fluent-button
        appearance="transparent"
        size="small"
        icon="chevronDown"
        [disabled]="currentDisabled()"
        ariaLabel="Toggle options"
        (clicked)="toggle()"
      />
    </div>
    @if (open()) {
      <ul [id]="listboxId" role="listbox" class="fluent-combobox-listbox">
        @for (option of filteredOptions(); track option.value; let i = $index) {
          <li
            [id]="listboxId + '-' + i"
            role="option"
            [attr.aria-selected]="currentValue() === option.value"
            [class.fluent-combobox-option-active]="i === activeIndex()"
            [class.fluent-combobox-option-disabled]="option.disabled"
            (mousedown)="select(option)"
          >
            {{ option.label }}
          </li>
        } @empty {
          <li class="fluent-combobox-empty">No options</li>
        }
      </ul>
    }
  `,
  host: { '[class]': 'classes()', '(focusout)': 'onFocusOut($event)' },
  styles: [`
    :host { position: relative; display: inline-block; font-family: var(--fontFamilyBase); font-size: var(--fontSizeBase300); min-width: 200px; }
    .fluent-combobox-input-wrap {
      position: relative;
      display: flex; align-items: center;
      min-height: 32px;
      box-sizing: border-box;
      border: var(--strokeWidthThin) solid var(--colorNeutralStroke1);
      border-bottom-color: var(--colorNeutralStrokeAccessible);
      border-radius: var(--borderRadiusMedium);
      background: var(--colorNeutralBackground1);
      color: var(--colorNeutralForeground1);
      transition: border-color var(--durationFaster) var(--curveEasyEase),
                  background-color var(--durationFaster) var(--curveEasyEase);
    }
    :host(:hover:where(:not(.fluent-combobox-disabled):not(:focus-within))) .fluent-combobox-input-wrap {
      border-color: var(--colorNeutralStroke1Hover);
      border-bottom-color: var(--colorNeutralStrokeAccessibleHover);
    }
    :host(:focus-within:where(:not(.fluent-combobox-disabled))) .fluent-combobox-input-wrap {
      border-color: var(--colorNeutralStroke1Pressed);
      border-bottom-color: var(--colorNeutralStrokeAccessiblePressed);
    }
    :host(.fluent-combobox-underline) .fluent-combobox-input-wrap {
      border-top-color: transparent;
      border-right-color: transparent;
      border-left-color: transparent;
      border-bottom-color: var(--colorNeutralStrokeAccessible);
      border-radius: 0;
      background: transparent;
    }
    :host(.fluent-combobox-underline:hover:where(:not(.fluent-combobox-disabled):not(:focus-within))) .fluent-combobox-input-wrap {
      border-top-color: transparent;
      border-right-color: transparent;
      border-left-color: transparent;
      border-bottom-color: var(--colorNeutralStrokeAccessibleHover);
    }
    :host(.fluent-combobox-underline:focus-within:where(:not(.fluent-combobox-disabled))) .fluent-combobox-input-wrap {
      border-top-color: transparent;
      border-right-color: transparent;
      border-left-color: transparent;
      border-bottom-color: var(--colorNeutralStrokeAccessiblePressed);
    }
    :host(.fluent-combobox-filled-darker) .fluent-combobox-input-wrap {
      border-color: transparent;
      border-bottom-color: var(--colorNeutralStrokeAccessible);
      background: var(--colorNeutralBackground3);
    }
    :host(.fluent-combobox-filled-lighter) .fluent-combobox-input-wrap {
      border-color: transparent;
      border-bottom-color: var(--colorNeutralStrokeAccessible);
      background: var(--colorNeutralBackground1);
    }
    :host(.fluent-combobox-filled-darker:hover:where(:not(.fluent-combobox-disabled):not(:focus-within))) .fluent-combobox-input-wrap {
      border-color: transparent;
      border-bottom-color: var(--colorNeutralStrokeAccessibleHover);
      background: var(--colorNeutralBackground3Hover);
    }
    :host(.fluent-combobox-filled-darker:focus-within:where(:not(.fluent-combobox-disabled))) .fluent-combobox-input-wrap {
      border-color: transparent;
      border-bottom-color: var(--colorNeutralStrokeAccessiblePressed);
      background: var(--colorNeutralBackground3Pressed);
    }
    :host(.fluent-combobox-filled-lighter:hover:where(:not(.fluent-combobox-disabled):not(:focus-within))) .fluent-combobox-input-wrap {
      border-color: transparent;
      border-bottom-color: var(--colorNeutralStrokeAccessibleHover);
      background: var(--colorNeutralBackground1Hover);
    }
    :host(.fluent-combobox-filled-lighter:focus-within:where(:not(.fluent-combobox-disabled))) .fluent-combobox-input-wrap {
      border-color: transparent;
      border-bottom-color: var(--colorNeutralStrokeAccessiblePressed);
      background: var(--colorNeutralBackground1Pressed);
    }
    .fluent-combobox-input-wrap::after {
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
    :host(.fluent-combobox-underline) .fluent-combobox-input-wrap::after { border-radius: 0; }
    :host(:focus-within:where(:not(.fluent-combobox-disabled))) .fluent-combobox-input-wrap::after { transform: scaleX(1); }
    :host(.fluent-combobox-disabled) .fluent-combobox-input-wrap::after { display: none; }
    input {
      flex: 1; min-width: 0; height: 30px; border: 0; outline: 0; background: transparent;
      padding: 0 4px 0 12px; color: inherit; font: inherit;
    }
    :host(.fluent-combobox-small) .fluent-combobox-input-wrap { min-height: 24px; }
    :host(.fluent-combobox-small) input { height: 22px; padding-inline-start: var(--spacingHorizontalS); font-size: var(--fontSizeBase200); }
    :host(.fluent-combobox-large) .fluent-combobox-input-wrap { min-height: 40px; }
    :host(.fluent-combobox-large) input { height: 38px; padding-inline-start: var(--spacingHorizontalL); font-size: var(--fontSizeBase400); }
    input::placeholder { color: var(--colorNeutralForeground4); }
    .fluent-combobox-listbox {
      position: absolute; top: calc(100% + 2px); left: 0; right: 0; z-index: 100;
      margin: 0; padding: var(--spacingVerticalXS) 0; list-style: none;
      max-height: 240px; overflow-y: auto;
      background: var(--colorNeutralBackground1);
      border: var(--strokeWidthThin) solid var(--colorNeutralStroke1);
      border-radius: var(--borderRadiusMedium);
      box-shadow: var(--shadow16);
    }
    .fluent-combobox-listbox li {
      padding: 6px 12px; cursor: pointer; color: var(--colorNeutralForeground1);
    }
    .fluent-combobox-listbox li:hover,
    .fluent-combobox-option-active { background: var(--colorSubtleBackgroundHover); }
    .fluent-combobox-option-disabled { color: var(--colorNeutralForegroundDisabled); cursor: not-allowed; }
    .fluent-combobox-empty { color: var(--colorNeutralForeground3); cursor: default; }
    :host(.fluent-combobox-disabled) .fluent-combobox-input-wrap {
      background: var(--colorNeutralBackgroundDisabled); border-color: var(--colorNeutralStrokeDisabled);
      color: var(--colorNeutralForegroundDisabled);
    }
    :host(.fluent-combobox-disabled) input { cursor: not-allowed; }
  `],
})
export class FluentComboboxComponent implements ControlValueAccessor {
  private readonly inputEl = viewChild<ElementRef<HTMLInputElement>>('inputEl');

  readonly options = input<FluentOption[]>([]);
  readonly value = input('');
  readonly placeholder = input('');
  readonly disabled = input(false);
  readonly appearance = input<'outline' | 'underline' | 'filled-darker' | 'filled-lighter'>('outline');
  readonly size = input<'small' | 'medium' | 'large'>('medium');
  readonly name = input<string | undefined>(undefined);
  readonly ariaLabel = input<string | undefined>(undefined);
  readonly inputId = input<string | undefined>(undefined);
  readonly valueChange = output<string>();
  readonly id = fluentId('fluent-combobox');
  readonly listboxId = `${this.id}-listbox`;

  private onChange: (value: string) => void = () => {};
  private onTouched: () => void = () => {};
  private readonly cvaValue = signal<string | null>(null);
  private readonly disabledState = signal<boolean | null>(null);
  private readonly querySignal = signal('');
  private readonly openSignal = signal(false);
  private readonly activeIndexSignal = signal(-1);

  readonly currentValue = computed(() => this.cvaValue() ?? this.value());
  readonly currentDisabled = computed(() => this.disabledState() ?? this.disabled());
  readonly classes = computed(() => [
    'fluent-combobox',
    `fluent-combobox-${this.size()}`,
    `fluent-combobox-${this.appearance()}`,
    this.currentDisabled() ? 'fluent-combobox-disabled' : '',
  ].filter(Boolean).join(' '));
  query = this.querySignal.asReadonly();
  open = this.openSignal.asReadonly();
  activeIndex = this.activeIndexSignal.asReadonly();
  filteredOptions = computed(() => {
    const q = this.querySignal().trim().toLowerCase();
    const opts = this.options();
    return q ? opts.filter((item) => item.label.toLowerCase().includes(q)) : opts;
  });

  writeValue(value: string): void {
    const match = this.options().find((option) => option.value === value);
    this.querySignal.set(match?.label ?? value ?? '');
    this.cvaValue.set(value ?? '');
  }
  registerOnChange(fn: (value: string) => void): void { this.onChange = fn; }
  registerOnTouched(fn: () => void): void { this.onTouched = fn; }
  setDisabledState(isDisabled: boolean): void { this.disabledState.set(isDisabled); }

  onQuery(event: Event): void {
    this.querySignal.set((event.target as HTMLInputElement).value);
    this.openSignal.set(true);
    this.activeIndexSignal.set(-1);
  }

  openList(): void {
    if (!this.currentDisabled()) this.openSignal.set(true);
  }

  toggle(): void {
    if (this.currentDisabled()) return;
    this.openSignal.update((value) => !value);
    if (this.openSignal()) this.inputEl()?.nativeElement.focus();
  }

  select(option: FluentOption): void {
    if (option.disabled || this.currentDisabled()) return;
    this.querySignal.set(option.label);
    this.cvaValue.set(option.value);
    this.onChange(option.value);
    this.onTouched();
    this.valueChange.emit(option.value);
    this.openSignal.set(false);
  }

  onKeydown(event: KeyboardEvent): void {
    const items = this.filteredOptions();
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      this.openSignal.set(true);
      this.activeIndexSignal.update((index) => Math.min(index + 1, items.length - 1));
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      this.activeIndexSignal.update((index) => Math.max(index - 1, 0));
    } else if (event.key === 'Enter' && this.openSignal() && this.activeIndexSignal() >= 0) {
      event.preventDefault();
      this.select(items[this.activeIndexSignal()]);
    } else if (event.key === 'Escape') {
      this.openSignal.set(false);
    }
  }

  onFocusOut(event: FocusEvent): void {
    const next = event.relatedTarget as Node | null;
    if (!next || !this.hostContains(next)) {
      this.openSignal.set(false);
      this.onTouched();
    }
  }

  private hostContains(node: Node): boolean {
    return this.inputEl()?.nativeElement.parentElement?.parentElement?.contains(node) ?? false;
  }
}
