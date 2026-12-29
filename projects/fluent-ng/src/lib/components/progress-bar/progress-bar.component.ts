import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

@Component({
  selector: 'fluent-progress-bar',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (label()) {
      <div class="fluent-progress-label">
        <span>{{ label() }}</span>
        @if (showValue()) { <span>{{ clamped() }}%</span> }
      </div>
    }
    <div class="fluent-progress-track" role="progressbar" [attr.aria-label]="label() || ariaLabel()" [attr.aria-valuenow]="clamped()" aria-valuemin="0" aria-valuemax="100">
      <div class="fluent-progress-fill" [style.width.%]="clamped()"></div>
    </div>
  `,
  host: { '[class]': 'classes()' },
  styles: [`
    :host { display: block; font-family: var(--fontFamilyBase); font-size: var(--fontSizeBase200); color: var(--colorNeutralForeground2); }
    .fluent-progress-label { display: flex; justify-content: space-between; margin-bottom: var(--spacingVerticalXS); }
    .fluent-progress-track {
      height: 4px; border-radius: var(--borderRadiusCircular);
      background: var(--colorNeutralStencil1); overflow: hidden;
    }
    :host(.fluent-progress-bar-large) .fluent-progress-track { height: 8px; }
    .fluent-progress-fill {
      height: 100%; border-radius: inherit; background: var(--colorCompoundBrandBackground);
      transition: width var(--durationNormal) var(--curveEasyEase);
    }
    :host(.fluent-progress-bar-success) .fluent-progress-fill { background: var(--colorPaletteGreenBackground3); }
    :host(.fluent-progress-bar-warning) .fluent-progress-fill { background: var(--colorPaletteYellowBackground3); }
    :host(.fluent-progress-bar-error) .fluent-progress-fill { background: var(--colorPaletteRedBackground3); }
  `],
})
export class FluentProgressBarComponent {
  readonly value = input(0);
  readonly label = input<string | undefined>(undefined);
  readonly ariaLabel = input<string | undefined>(undefined);
  readonly showValue = input(false);
  readonly size = input<'small' | 'large'>('small');
  readonly color = input<'brand' | 'success' | 'warning' | 'error'>('brand');

  readonly clamped = computed(() => Math.min(100, Math.max(0, this.value())));
  readonly classes = computed(() => [
    'fluent-progress-bar',
    `fluent-progress-bar-${this.size()}`,
    this.color() !== 'brand' ? `fluent-progress-bar-${this.color()}` : '',
  ].filter(Boolean).join(' '));
}
