import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

@Component({
  selector: 'fluent-skeleton',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '',
  host: {
    '[class]': 'classes()',
    '[attr.aria-hidden]': 'true',
    '[style.width]': 'width()',
    '[style.height]': 'height()',
  },
  styles: [`
    :host {
      display: block;
      height: 16px;
      width: 100%;
      border-radius: var(--borderRadiusMedium);
      background: linear-gradient(90deg, var(--colorNeutralStencil1) 0%, var(--colorNeutralStencil2) 50%, var(--colorNeutralStencil1) 100%);
      background-size: 200% 100%;
      animation: fluent-skeleton-pulse 1.5s var(--curveEasyEase) infinite;
    }
    :host(.fluent-skeleton-circle) { border-radius: 50%; width: 40px; height: 40px; }
    :host(.fluent-skeleton-rectangle) { border-radius: var(--borderRadiusLarge); }
    :host(.fluent-skeleton-animation-none) { animation: none; }
  `],
})
export class FluentSkeletonComponent {
  readonly shape = input<'line' | 'circle' | 'rectangle'>('line');
  readonly width = input<string | undefined>(undefined);
  readonly height = input<string | undefined>(undefined);
  readonly animation = input<'pulse' | 'none'>('pulse');

  readonly classes = computed(() => [
    'fluent-skeleton',
    `fluent-skeleton-${this.shape()}`,
    this.animation() === 'none' ? 'fluent-skeleton-animation-none' : '',
  ].filter(Boolean).join(' '));
}
