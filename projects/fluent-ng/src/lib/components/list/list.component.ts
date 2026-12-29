import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

@Component({
  selector: 'fluent-list',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content />',
  host: { '[class]': 'classes()', '[attr.role]': '"list"' },
  styles: [`
    :host { display: flex; flex-direction: column; gap: var(--spacingVerticalXS); font-family: var(--fontFamilyBase); }
    :host(.fluent-list-size-small) { font-size: var(--fontSizeBase200); }
    :host(.fluent-list-size-large) { font-size: var(--fontSizeBase400); }
  `],
})
export class FluentListComponent {
  readonly size = input<'small' | 'medium' | 'large'>('medium');
  readonly classes = computed(() => `fluent-list fluent-list-size-${this.size()}`);
}

@Component({
  selector: 'fluent-list-item',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content />',
  host: { '[attr.role]': '"listitem"', class: 'fluent-list-item' },
  styles: [`
    :host {
      display: flex; align-items: center; gap: var(--spacingHorizontalS);
      min-height: 32px; padding: 4px 8px; border-radius: var(--borderRadiusMedium);
      color: var(--colorNeutralForeground1);
    }
    :host(:hover) { background: var(--colorSubtleBackgroundHover); }
  `],
})
export class FluentListItemComponent {}
