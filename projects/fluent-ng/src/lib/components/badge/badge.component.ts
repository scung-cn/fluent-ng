import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

@Component({
  selector: 'fluent-badge',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (icon()) { <span class="fluent-badge-dot" aria-hidden="true"></span> }
    <ng-content />
  `,
  host: { '[class]': 'classes()' },
  styles: [`
    :host {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      height: 20px;
      padding: 0 8px;
      border-radius: var(--borderRadiusCircular);
      font-size: var(--fontSizeBase200);
      font-weight: var(--fontWeightSemibold);
      line-height: 20px;
      white-space: nowrap;
      color: var(--colorNeutralForeground1);
      background: var(--colorNeutralBackground4);
      border: var(--strokeWidthThin) solid var(--colorNeutralStroke1);
    }
    :host(.fluent-badge-small) { height: 16px; padding: 0 6px; font-size: 10px; line-height: 16px; }
    :host(.fluent-badge-primary) { background: var(--colorBrandBackground); color: var(--colorNeutralForegroundOnBrand); border-color: transparent; }
    :host(.fluent-badge-success) { background: var(--colorPaletteGreenBackground3); color: var(--colorNeutralForegroundOnBrand); border-color: transparent; }
    :host(.fluent-badge-warning) { background: var(--colorPaletteYellowBackground3); color: var(--colorNeutralForeground1); border-color: transparent; }
    :host(.fluent-badge-danger) { background: var(--colorPaletteRedBackground3); color: var(--colorNeutralForegroundOnBrand); border-color: transparent; }
    :host(.fluent-badge-info) { background: var(--colorPaletteBlueBackground3); color: var(--colorNeutralForegroundOnBrand); border-color: transparent; }
    :host(.fluent-badge-outline) { background: transparent; border-color: var(--colorNeutralStroke1); }
    :host(.fluent-badge-tall) { height: 24px; }
    .fluent-badge-dot { width: 6px; height: 6px; border-radius: 50%; background: currentColor; }
  `],
})
export class FluentBadgeComponent {
  readonly appearance = input<'filled' | 'outline' | 'tall'>('filled');
  readonly color = input<'neutral' | 'brand' | 'success' | 'warning' | 'danger' | 'info'>('neutral');
  readonly size = input<'small' | 'medium'>('medium');
  readonly icon = input(false);

  readonly classes = computed(() => [
    'fluent-badge',
    `fluent-badge-${this.appearance()}`,
    this.color() !== 'neutral' ? `fluent-badge-${this.color()}` : '',
    this.size() === 'small' ? 'fluent-badge-small' : '',
  ].filter(Boolean).join(' '));
}
