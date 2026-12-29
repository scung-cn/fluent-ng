import { ChangeDetectionStrategy, Component, contentChildren, inject, input, output } from '@angular/core';
import { fluentId } from '../../core/common';
import { FluentIconComponent } from '../icon/icon.component';

@Component({
  selector: 'fluent-accordion-item',
  standalone: true,
  imports: [FluentIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <button
      type="button"
      class="fluent-accordion-header"
      [id]="headerId"
      [attr.aria-expanded]="expanded()"
      [attr.aria-controls]="panelId"
      (click)="toggle()"
    >
      <fluent-icon [name]="expanded() ? 'chevronDown' : 'chevronRight'" [size]="16" />
      <span>{{ title() }}</span>
    </button>
    @if (expanded()) {
      <div class="fluent-accordion-panel" [id]="panelId" role="region" [attr.aria-labelledby]="headerId"><ng-content /></div>
    }
  `,
  host: { '[class]': '"fluent-accordion-item" + (expanded() ? " fluent-accordion-item-open" : "")' },
  styles: [`
    :host { display: block; border-bottom: var(--strokeWidthThin) solid var(--colorNeutralStroke1); }
    .fluent-accordion-header {
      display: flex; align-items: center; gap: var(--spacingHorizontalS);
      width: 100%; min-height: 44px; padding: 0 var(--spacingHorizontalM);
      border: 0; background: transparent; color: var(--colorNeutralForeground1);
      font-family: var(--fontFamilyBase); font-size: var(--fontSizeBase400); font-weight: var(--fontWeightSemibold);
      text-align: start; cursor: pointer;
    }
    .fluent-accordion-header:hover { background: var(--colorSubtleBackgroundHover); }
    .fluent-accordion-header:focus-visible { outline: 2px solid var(--colorStrokeFocus2); outline-offset: -2px; }
    .fluent-accordion-panel {
      padding: 0 var(--spacingHorizontalL) var(--spacingVerticalM) 36px;
      color: var(--colorNeutralForeground2); font-size: var(--fontSizeBase300);
    }
  `],
})
export class FluentAccordionItemComponent {
  private readonly accordion = inject(FluentAccordionComponent, { optional: true });

  readonly title = input.required<string>();
  readonly expanded = input(false);
  readonly expandedChange = output<boolean>();
  private readonly autoId = fluentId('fluent-accordion-item');
  readonly headerId = `${this.autoId}-header`;
  readonly panelId = `${this.autoId}-panel`;

  toggle(): void {
    if (this.accordion) {
      this.accordion.handleToggle(this);
      return;
    }
    this.expandedChange.emit(!this.expanded());
  }
}

@Component({
  selector: 'fluent-accordion',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ng-content />
  `,
  host: { '[class]': '"fluent-accordion fluent-accordion-" + appearance()' },
  styles: [`
    :host { display: block; font-family: var(--fontFamilyBase); border-top: var(--strokeWidthThin) solid var(--colorNeutralStroke1); }
    :host(.fluent-accordion-filled) fluent-accordion-item { background: var(--colorNeutralBackground1); }
  `],
})
export class FluentAccordionComponent {
  readonly appearance = input<'filled' | 'plain'>('plain');
  readonly multiple = input(false);
  readonly collapsible = input(true);

  private readonly items = contentChildren(FluentAccordionItemComponent, { descendants: true });

  handleToggle(item: FluentAccordionItemComponent): void {
    const next = !item.expanded();
    if (!next && !this.collapsible()) return;
    if (next && !this.multiple()) {
      for (const other of this.items()) {
        if (other !== item && other.expanded()) other.expandedChange.emit(false);
      }
    }
    item.expandedChange.emit(next);
  }
}
