import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { fluentId } from '../../core/common';

@Component({
  selector: 'fluent-label',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <label class="fluent-label-control" [attr.for]="forId()" [attr.id]="id">
      <ng-content />
      @if (required()) {
        <span class="fluent-label-required" aria-hidden="true">*</span>
      }
    </label>
  `,
  host: {
    '[class]': 'classes()',
  },
  styles: [`
    :host {
      display: inline-flex;
      font-family: var(--fontFamilyBase);
      font-size: var(--fontSizeBase300);
      line-height: var(--lineHeightBase300);
      color: var(--colorNeutralForeground2);
      margin-bottom: var(--spacingVerticalXS);
    }
    .fluent-label-control {
      display: inline-flex;
      align-items: center;
      gap: 2px;
      font: inherit;
      color: inherit;
      cursor: default;
    }
    :host(.fluent-label-required-indicator) .fluent-label-control { font-weight: var(--fontWeightSemibold); }
    :host(.fluent-label-small) .fluent-label-control { font-size: var(--fontSizeBase200); line-height: var(--lineHeightBase200); }
    .fluent-label-required { color: var(--colorPaletteRedForeground1); }
  `],
})
export class FluentLabelComponent {
  readonly forId = input<string | undefined>(undefined, { alias: 'for' });
  readonly required = input(false);
  readonly size = input<'small' | 'medium'>('medium');
  readonly weight = input<'regular' | 'semibold'>('regular');
  readonly id = fluentId('fluent-label');

  readonly classes = computed(() => [
    'fluent-label',
    this.size() === 'small' ? 'fluent-label-small' : '',
    this.weight() === 'semibold' ? 'fluent-label-required-indicator' : '',
  ].filter(Boolean).join(' '));
}
