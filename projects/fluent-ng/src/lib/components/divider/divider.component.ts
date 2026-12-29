import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

@Component({
  selector: 'fluent-divider',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `@if (label()) { <span class="fluent-divider-label">{{ label() }}</span> }`,
  host: {
    '[class]': 'classes()',
    '[attr.role]': 'label() ? "separator" : "none"',
  },
  styles: [`
    :host {
      display: flex;
      align-items: center;
      gap: var(--spacingHorizontalM);
      color: var(--colorNeutralForeground3);
      font-size: var(--fontSizeBase200);
      margin: var(--spacingVerticalM) 0;
    }
    :host(.fluent-divider-vertical) {
      display: inline-flex;
      width: 1px;
      min-height: 20px;
      height: auto;
      align-self: stretch;
      margin: 0 var(--spacingHorizontalM);
    }
    :host::before, :host::after {
      content: '';
      flex: 1;
      height: 1px;
      background: var(--colorNeutralStroke2, var(--colorNeutralStroke1));
    }
    :host(.fluent-divider-vertical)::before,
    :host(.fluent-divider-vertical)::after { display: none; }
    :host(.fluent-divider-vertical) {
      background: var(--colorNeutralStroke1);
    }
  `],
})
export class FluentDividerComponent {
  readonly vertical = input(false);
  readonly label = input<string | undefined>(undefined);

  readonly classes = computed(() => [
    'fluent-divider',
    this.vertical() ? 'fluent-divider-vertical' : 'fluent-divider-horizontal',
  ].join(' '));
}
