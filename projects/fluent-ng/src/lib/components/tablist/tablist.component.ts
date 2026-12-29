import { ChangeDetectionStrategy, Component, ElementRef, computed, inject, input, output } from '@angular/core';
import { FluentOption, fluentId } from '../../core/common';

@Component({
  selector: 'fluent-tablist',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="fluent-tablist-tabs" role="tablist" [attr.aria-label]="ariaLabel()" [attr.aria-orientation]="vertical() ? 'vertical' : 'horizontal'">
      @for (tab of tabs(); track tab.value; let i = $index) {
        <button
          type="button"
          role="tab"
          [id]="tabId(i)"
          class="fluent-tab"
          [class.fluent-tab-selected]="selected() === tab.value"
          [attr.aria-selected]="selected() === tab.value"
          [attr.aria-controls]="panelId()"
          [tabindex]="selected() === tab.value ? 0 : -1"
          [disabled]="tab.disabled"
          (click)="selectedChange.emit(tab.value)"
          (keydown)="onKeydown($event, i)"
        >
          {{ tab.label }}
        </button>
      }
    </div>
    <div class="fluent-tablist-panel" role="tabpanel" [id]="panelId()" [attr.aria-labelledby]="selectedTabId()">
      <ng-content />
    </div>
  `,
  host: { '[class]': 'classes()' },
  styles: [`
    :host { display: block; font-family: var(--fontFamilyBase); font-size: var(--fontSizeBase300); color: var(--colorNeutralForeground1); }
    .fluent-tablist-tabs { display: flex; gap: var(--spacingHorizontalXXS); border-bottom: var(--strokeWidthThin) solid var(--colorNeutralStroke1); }
    :host(.fluent-tablist-vertical) .fluent-tablist-tabs { flex-direction: column; border-bottom: 0; border-inline-end: var(--strokeWidthThin) solid var(--colorNeutralStroke1); }
    .fluent-tab {
      position: relative; border: 0; background: transparent; padding: 8px 12px;
      min-height: 40px; font: inherit; font-weight: var(--fontWeightSemibold);
      color: var(--colorNeutralForeground2); cursor: pointer;
    }
    .fluent-tab:hover { background: var(--colorSubtleBackgroundHover); color: var(--colorNeutralForeground1); }
    .fluent-tab-selected { color: var(--colorBrandForeground1); }
    .fluent-tab-selected::after {
      content: ''; position: absolute; left: 0; right: 0; bottom: -1px; height: 2px;
      background: var(--colorCompoundBrandStroke); border-radius: 2px;
    }
    :host(.fluent-tablist-vertical) .fluent-tab-selected::after {
      left: auto; top: 0; bottom: 0; width: 2px; height: auto; right: -1px;
    }
    .fluent-tab:focus-visible { outline: 2px solid var(--colorStrokeFocus2); outline-offset: -2px; }
    .fluent-tab:disabled { color: var(--colorNeutralForegroundDisabled); cursor: not-allowed; }
    .fluent-tablist-panel { padding: var(--spacingVerticalM) 0; }
  `],
})
export class FluentTablistComponent {
  private readonly host = inject(ElementRef<HTMLElement>);
  private readonly baseId = fluentId('fluent-tablist');

  readonly tabs = input<FluentOption[]>([]);
  readonly selected = input('');
  readonly orientation = input<'horizontal' | 'vertical'>('horizontal');
  readonly size = input<'small' | 'medium' | 'large'>('medium');
  readonly ariaLabel = input<string | undefined>(undefined);
  readonly selectedChange = output<string>();

  readonly vertical = computed(() => this.orientation() === 'vertical');
  readonly classes = computed(() => `fluent-tablist fluent-tablist-${this.orientation()} fluent-tablist-${this.size()}`);
  readonly panelId = computed(() => `${this.baseId}-panel`);
  readonly selectedTabId = computed(() => {
    const index = this.tabs().findIndex((tab) => tab.value === this.selected());
    return index >= 0 ? this.tabId(index) : null;
  });

  tabId(index: number): string {
    return `${this.baseId}-tab-${index}`;
  }

  onKeydown(event: KeyboardEvent, index: number): void {
    const tabs = this.tabs().filter((tab) => !tab.disabled);
    const current = tabs.findIndex((tab) => tab.value === this.selected());
    let next = current;
    if (!tabs.length) return;
    if (event.key === (this.vertical() ? 'ArrowDown' : 'ArrowRight')) next = (Math.max(current, -1) + 1) % tabs.length;
    else if (event.key === (this.vertical() ? 'ArrowUp' : 'ArrowLeft')) next = (Math.max(current, 0) - 1 + tabs.length) % tabs.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = tabs.length - 1;
    else return;
    event.preventDefault();
    this.selectedChange.emit(tabs[next].value);
    queueMicrotask(() => {
      const buttons = Array.from(this.host.nativeElement.querySelectorAll('[role="tab"]') as NodeListOf<HTMLElement>);
      buttons.find((button) => button.id === this.tabId(this.tabs().findIndex((tab) => tab.value === tabs[next].value)))?.focus();
    });
    void index;
  }
}
