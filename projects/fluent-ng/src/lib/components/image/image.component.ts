import { ChangeDetectionStrategy, Component, computed, input, linkedSignal } from '@angular/core';

@Component({
  selector: 'fluent-image',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (!failed()) {
      <img [src]="src()" [alt]="alt()" [attr.loading]="loading()" (error)="failed.set(true)" />
    } @else {
      <span class="fluent-image-fallback" role="img" [attr.aria-label]="alt()">{{ fallbackText() }}</span>
    }
  `,
  host: { '[class]': 'classes()' },
  styles: [`
    :host { display: inline-block; overflow: hidden; border-radius: var(--borderRadiusMedium); }
    img { display: block; max-width: 100%; height: auto; }
    :host(.fluent-image-square) { aspect-ratio: 1; }
    :host(.fluent-image-16x9) { aspect-ratio: 16 / 9; }
    :host(.fluent-image-square) img,
    :host(.fluent-image-16x9) img { width: 100%; height: 100%; object-fit: cover; }
    .fluent-image-fallback { display: inline-flex; align-items: center; justify-content: center; min-height: 40px; padding: 8px; background: var(--colorNeutralBackground3); color: var(--colorNeutralForeground3); font-size: var(--fontSizeBase200); }
  `],
})
export class FluentImageComponent {
  readonly src = input.required<string>();
  readonly alt = input('');
  readonly shape = input<'default' | 'square' | '16x9'>('default');
  readonly loading = input<'lazy' | 'eager'>('lazy');
  readonly fallbackText = input('Image unavailable');
  readonly failed = linkedSignal<string, boolean>({
    source: () => this.src(),
    computation: () => false,
  });

  readonly classes = computed(() => `fluent-image fluent-image-${this.shape()}`);
}
