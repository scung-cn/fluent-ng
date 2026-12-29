import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

export type FluentTextAlign = 'start' | 'center' | 'end' | 'justify';
export type FluentTextWeight = 'regular' | 'medium' | 'semibold' | 'bold';

@Component({
  selector: 'fluent-text',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content />',
  host: {
    '[class]': 'classes()',
  },
  styles: [`
    :host { display: block; margin: 0; color: var(--colorNeutralForeground1); }
    :host(.fluent-text-inline) { display: inline; }
    :host(.fluent-text-caption) { font-size: var(--fontSizeBase200); line-height: var(--lineHeightBase200); }
    :host(.fluent-text-body) { font-size: var(--fontSizeBase300); line-height: var(--lineHeightBase300); }
    :host(.fluent-text-subtitle) { font-size: var(--fontSizeBase400); line-height: var(--lineHeightBase400); }
    :host(.fluent-text-title) { font-size: var(--fontSizeBase500); line-height: var(--lineHeightBase500); font-weight: var(--fontWeightSemibold); }
    :host(.fluent-text-subheadline) { font-size: var(--fontSizeBase600); line-height: var(--lineHeightBase600); font-weight: var(--fontWeightSemibold); }
    :host(.fluent-text-display) { font-size: var(--fontSizeHero800); line-height: 40px; font-weight: var(--fontWeightSemibold); }
    :host(.fluent-text-regular) { font-weight: var(--fontWeightRegular); }
    :host(.fluent-text-medium) { font-weight: var(--fontWeightMedium); }
    :host(.fluent-text-semibold) { font-weight: var(--fontWeightSemibold); }
    :host(.fluent-text-bold) { font-weight: var(--fontWeightBold); }
    :host(.fluent-text-secondary) { color: var(--colorNeutralForeground2); }
    :host(.fluent-text-tertiary) { color: var(--colorNeutralForeground3); }
    :host(.fluent-text-brand) { color: var(--colorBrandForeground1); }
    :host(.fluent-text-success) { color: var(--colorPaletteGreenForeground1); }
    :host(.fluent-text-warning) { color: var(--colorPaletteYellowForeground1); }
    :host(.fluent-text-error) { color: var(--colorPaletteRedForeground1); }
    :host(.fluent-text-nowrap) { white-space: nowrap; }
    :host(.fluent-text-truncate) { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    :host(.fluent-text-align-center) { text-align: center; }
    :host(.fluent-text-align-end) { text-align: end; }
    :host(.fluent-text-align-justify) { text-align: justify; }
  `],
})
export class FluentTextComponent {
  readonly size = input<'caption' | 'body' | 'subtitle' | 'title' | 'subheadline' | 'display'>('body');
  readonly weight = input<FluentTextWeight | undefined>(undefined);
  readonly tone = input<'primary' | 'secondary' | 'tertiary' | 'brand' | 'success' | 'warning' | 'error'>('primary');
  readonly align = input<FluentTextAlign>('start');
  readonly inline = input(false);
  readonly nowrap = input(false);
  readonly truncate = input(false);

  readonly classes = computed(() => [
    'fluent-text',
    `fluent-text-${this.size()}`,
    this.weight() ? `fluent-text-${this.weight()}` : '',
    this.tone() !== 'primary' ? `fluent-text-${this.tone()}` : '',
    this.align() !== 'start' ? `fluent-text-align-${this.align()}` : '',
    this.inline() ? 'fluent-text-inline' : '',
    this.nowrap() && !this.truncate() ? 'fluent-text-nowrap' : '',
    this.truncate() ? 'fluent-text-truncate' : '',
  ].filter(Boolean).join(' '));
}
