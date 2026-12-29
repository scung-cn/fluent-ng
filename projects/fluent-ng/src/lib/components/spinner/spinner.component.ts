import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

@Component({
  selector: 'fluent-spinner',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <span class="fluent-spinner-ring" role="progressbar" [attr.aria-label]="label() || 'Loading'"></span>
    @if (label()) { <span class="fluent-spinner-label">{{ label() }}</span> }
  `,
  host: { '[class]': 'classes()' },
  styles: [`
    :host { display: inline-flex; align-items: center; gap: var(--spacingHorizontalS); font-family: var(--fontFamilyBase); font-size: var(--fontSizeBase300); color: var(--colorNeutralForeground2); }
    .fluent-spinner-ring {
      display: inline-block; width: 20px; height: 20px; flex: none;
      border: 2px solid var(--colorNeutralStroke1);
      border-top-color: var(--colorCompoundBrandStroke);
      border-radius: 50%;
      animation: fluent-spin 0.8s linear infinite;
    }
    :host(.fluent-spinner-xsmall) .fluent-spinner-ring { width: 12px; height: 12px; border-width: 1.5px; }
    :host(.fluent-spinner-small) .fluent-spinner-ring { width: 16px; height: 16px; }
    :host(.fluent-spinner-large) .fluent-spinner-ring { width: 28px; height: 28px; border-width: 3px; }
    @media (prefers-reduced-motion: reduce) {
      .fluent-spinner-ring { animation: none; }
    }
  `],
})
export class FluentSpinnerComponent {
  readonly size = input<'xsmall' | 'small' | 'medium' | 'large'>('medium');
  readonly label = input<string | undefined>(undefined);

  readonly classes = computed(() => `fluent-spinner fluent-spinner-${this.size()}`);
}
