import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

@Component({
  selector: 'fluent-toolbar',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content />',
  host: { '[class]': 'classes()', '[attr.role]': '"toolbar"', '[attr.aria-label]': 'ariaLabel()' },
  styles: [`
    :host {
      display: flex; align-items: center; gap: var(--spacingHorizontalXXS);
      padding: var(--spacingVerticalXS) var(--spacingHorizontalXS);
      background: var(--colorNeutralBackground1);
      border: var(--strokeWidthThin) solid var(--colorNeutralStroke1);
      border-radius: var(--borderRadiusMedium);
    }
    :host(.fluent-toolbar-subtle) { background: transparent; border-color: transparent; }
  `],
})
export class FluentToolbarComponent {
  readonly appearance = input<'default' | 'subtle'>('default');
  readonly ariaLabel = input<string | undefined>(undefined);
  readonly classes = computed(() => `fluent-toolbar fluent-toolbar-${this.appearance()}`);
}
