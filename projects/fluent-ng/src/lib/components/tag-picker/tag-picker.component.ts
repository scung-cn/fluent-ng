import { ChangeDetectionStrategy, Component, ElementRef, computed, inject, input, output, signal } from '@angular/core';
import { FluentOption, fluentId } from '../../core/common';
import { FluentTagComponent } from '../tag/tag.component';

@Component({
  selector: 'fluent-tag-picker',
  standalone: true,
  imports: [FluentTagComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="fluent-tag-picker-control">
      @for (tag of selected(); track tag) {
        <fluent-tag [label]="tag" [dismissible]="true" (dismissed)="remove(tag)">{{ tag }}</fluent-tag>
      }
      <input
        [value]="query()"
        [placeholder]="placeholder()"
        [disabled]="disabled()"
        [attr.aria-label]="ariaLabel() || 'Add tag'"
        [attr.aria-expanded]="showList() && suggestions().length > 0"
        [attr.aria-controls]="listId"
        [attr.aria-activedescendant]="activeIndex() >= 0 ? listId + '-' + activeIndex() : null"
        role="combobox"
        aria-autocomplete="list"
        (input)="onInput($event)"
        (keydown)="onKeydown($event)"
      />
    </div>
    @if (showList() && suggestions().length) {
      <ul class="fluent-tag-picker-list" role="listbox" [id]="listId">
        @for (option of suggestions(); track option.value; let i = $index) {
          <li
            role="option"
            [id]="listId + '-' + i"
            [attr.aria-selected]="activeIndex() === i"
            [class.fluent-tag-picker-option-active]="activeIndex() === i"
            (mousedown)="$event.preventDefault(); add(option.label)"
            (mouseenter)="setActiveIndex(i)"
          >{{ option.label }}</li>
        }
      </ul>
    }
  `,
  host: { '[class]': 'classes()', '(focusout)': 'onFocusOut($event)' },
  styles: [`
    :host { position: relative; display: block; font-family: var(--fontFamilyBase); font-size: var(--fontSizeBase300); }
    .fluent-tag-picker-control {
      position: relative;
      display: flex; flex-wrap: wrap; align-items: center; gap: var(--spacingHorizontalXS);
      box-sizing: border-box;
      min-height: 32px; padding: 2px 8px;
      border: var(--strokeWidthThin) solid var(--colorNeutralStroke1);
      border-bottom-color: var(--colorNeutralStrokeAccessible);
      border-radius: var(--borderRadiusMedium);
      background: var(--colorNeutralBackground1);
      color: var(--colorNeutralForeground1);
      transition: border-color var(--durationFaster) var(--curveEasyEase),
                  background-color var(--durationFaster) var(--curveEasyEase);
    }
    :host(:hover:where(:not(.fluent-tag-picker-disabled):not(:focus-within))) .fluent-tag-picker-control {
      border-color: var(--colorNeutralStroke1Hover);
      border-bottom-color: var(--colorNeutralStrokeAccessibleHover);
    }
    :host(:focus-within:where(:not(.fluent-tag-picker-disabled))) .fluent-tag-picker-control {
      border-color: var(--colorNeutralStroke1Pressed);
      border-bottom-color: var(--colorNeutralStrokeAccessiblePressed);
    }
    .fluent-tag-picker-control::after {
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
    :host(:focus-within:where(:not(.fluent-tag-picker-disabled))) .fluent-tag-picker-control::after { transform: scaleX(1); }
    :host(.fluent-tag-picker-disabled) .fluent-tag-picker-control {
      background: var(--colorNeutralBackgroundDisabled);
      border-color: var(--colorNeutralStrokeDisabled);
      color: var(--colorNeutralForegroundDisabled);
    }
    :host(.fluent-tag-picker-disabled) .fluent-tag-picker-control::after { display: none; }
    input { flex: 1; min-width: 80px; height: 24px; border: 0; outline: 0; background: transparent; color: inherit; font: inherit; padding: 0; }
    input::placeholder { color: var(--colorNeutralForeground4); }
    .fluent-tag-picker-list {
      position: absolute; top: calc(100% + 2px); inset-inline: 0; z-index: 100; margin: 0; padding: 4px 0;
      list-style: none; background: var(--colorNeutralBackground1);
      border: var(--strokeWidthThin) solid var(--colorNeutralStroke1); border-radius: var(--borderRadiusMedium); box-shadow: var(--shadow16);
    }
    .fluent-tag-picker-list li { padding: 6px 12px; cursor: pointer; }
    .fluent-tag-picker-list li:hover,
    .fluent-tag-picker-option-active { background: var(--colorSubtleBackgroundHover); }
  `],
})
export class FluentTagPickerComponent {
  private readonly host = inject(ElementRef<HTMLElement>);

  readonly options = input<FluentOption[]>([]);
  readonly selected = input<string[]>([]);
  readonly placeholder = input('Add tags');
  readonly disabled = input(false);
  readonly allowCustom = input(true);
  readonly ariaLabel = input<string | undefined>(undefined);
  readonly selectedChange = output<string[]>();
  readonly listId = fluentId('fluent-tag-picker-list');

  private readonly querySignal = signal('');
  private readonly openSignal = signal(false);
  private readonly activeIndexSignal = signal(-1);
  query = this.querySignal.asReadonly();
  showList = this.openSignal.asReadonly();
  activeIndex = this.activeIndexSignal.asReadonly();
  readonly classes = computed(() => `fluent-tag-picker${this.disabled() ? ' fluent-tag-picker-disabled' : ''}`);
  readonly suggestions = computed(() => {
    const q = this.querySignal().trim().toLowerCase();
    return this.options().filter((option) =>
      !this.selected().includes(option.label) &&
      (!q || option.label.toLowerCase().includes(q))
    );
  });

  onInput(event: Event): void {
    if (this.disabled()) return;
    this.querySignal.set((event.target as HTMLInputElement).value);
    this.openSignal.set(true);
    this.activeIndexSignal.set(-1);
  }

  setActiveIndex(index: number): void {
    if (!this.disabled()) this.activeIndexSignal.set(index);
  }

  add(value: string): void {
    if (this.disabled()) return;
    const trimmed = value.trim();
    if (!trimmed || this.selected().includes(trimmed)) return;
    this.selectedChange.emit([...this.selected(), trimmed]);
    this.querySignal.set('');
    this.openSignal.set(false);
    this.activeIndexSignal.set(-1);
  }

  onKeydown(event: KeyboardEvent): void {
    if (this.disabled()) return;
    const items = this.suggestions();
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      this.openSignal.set(true);
      this.activeIndexSignal.update((index) => Math.min(index + 1, items.length - 1));
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      this.activeIndexSignal.update((index) => Math.max(index - 1, 0));
    } else if (event.key === 'Enter') {
      event.preventDefault();
      const index = this.activeIndexSignal();
      if (this.openSignal() && index >= 0 && items[index]) this.add(items[index].label);
      else if (this.allowCustom()) this.add(this.querySignal());
      else if (items.length) this.add(items[0].label);
    } else if (event.key === 'Escape') {
      this.openSignal.set(false);
    } else if (event.key === 'Backspace') {
      this.onBackspace();
    }
  }

  onFocusOut(event: FocusEvent): void {
    const next = event.relatedTarget as Node | null;
    if (!next || !this.host.nativeElement.contains(next)) {
      this.openSignal.set(false);
      this.activeIndexSignal.set(-1);
    }
  }

  remove(tag: string): void {
    if (this.disabled()) return;
    this.selectedChange.emit(this.selected().filter((item) => item !== tag));
  }

  onBackspace(): void {
    if (this.disabled()) return;
    if (!this.querySignal() && this.selected().length) {
      this.selectedChange.emit(this.selected().slice(0, -1));
    }
  }
}
