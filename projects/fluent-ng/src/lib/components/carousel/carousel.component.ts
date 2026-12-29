import { ChangeDetectionStrategy, Component, computed, input, linkedSignal, output } from '@angular/core';
import { FluentButtonComponent } from '../button/button.component';

@Component({
  selector: 'fluent-carousel',
  standalone: true,
  imports: [FluentButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div
      class="fluent-carousel-viewport"
      role="region"
      aria-roledescription="carousel"
      [attr.aria-label]="ariaLabel() || 'Carousel'"
      tabindex="0"
      (keydown)="onKeydown($event)"
    >
      <div class="fluent-carousel-track" [style.transform]="'translateX(-' + index() * 100 + '%)'">
        @for (slide of slides(); track $index; let i = $index) {
          <div
            class="fluent-carousel-slide"
            role="group"
            aria-roledescription="slide"
            [attr.aria-label]="(i + 1) + ' of ' + slides().length"
            [attr.aria-hidden]="index() !== i"
            [attr.inert]="index() !== i ? '' : null"
          >{{ slide }}</div>
        }
      </div>
    </div>
    @if (slides().length > 1) {
      <div class="fluent-carousel-controls">
        <fluent-button appearance="subtle" size="small" icon="chevronLeft" ariaLabel="Previous slide" [disabled]="index() === 0" (clicked)="prev()" />
        <span class="fluent-carousel-indicator">{{ index() + 1 }} / {{ slides().length }}</span>
        <fluent-button appearance="subtle" size="small" icon="chevronRight" ariaLabel="Next slide" [disabled]="index() === slides().length - 1" (clicked)="next()" />
      </div>
    }
  `,
  host: { '[class]': 'classes()' },
  styles: [`
    :host { display: block; font-family: var(--fontFamilyBase); }
    .fluent-carousel-viewport { overflow: hidden; border-radius: var(--borderRadiusLarge); }
    .fluent-carousel-viewport:focus-visible { outline: var(--strokeWidthThick) solid var(--colorStrokeFocus2); outline-offset: 2px; }
    .fluent-carousel-track { display: flex; transition: transform var(--durationSlow) var(--curveDecelerateMid); }
    .fluent-carousel-slide { flex: 0 0 100%; min-width: 0; }
    .fluent-carousel-controls { display: flex; align-items: center; justify-content: center; gap: var(--spacingHorizontalM); margin-top: var(--spacingVerticalS); font-size: var(--fontSizeBase200); color: var(--colorNeutralForeground3); }
  `],
})
export class FluentCarouselComponent {
  readonly slides = input<string[]>([]);
  readonly activeIndex = input(0);
  readonly ariaLabel = input<string | undefined>(undefined);
  readonly indexChange = output<number>();

  private readonly localIndex = linkedSignal(() => this.clamp(this.activeIndex()));
  readonly index = computed(() => this.clamp(this.localIndex()));
  readonly classes = computed(() => 'fluent-carousel');

  prev(): void { this.navigate(this.index() - 1); }
  next(): void { this.navigate(this.index() + 1); }

  onKeydown(event: KeyboardEvent): void {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      this.prev();
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      this.next();
    } else if (event.key === 'Home') {
      event.preventDefault();
      this.navigate(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      this.navigate(this.slides().length - 1);
    }
  }

  private navigate(next: number): void {
    const value = this.clamp(next);
    if (value === this.index()) return;
    this.localIndex.set(value);
    this.indexChange.emit(value);
  }

  private clamp(value: number): number {
    return Math.min(Math.max(0, this.slides().length - 1), Math.max(0, value));
  }
}
