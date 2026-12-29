import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  HostListener,
  computed,
  inject,
  input,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { fluentId } from '../../core/common';
import { FluentButtonComponent } from '../button/button.component';

@Component({
  selector: 'fluent-popover',
  standalone: true,
  imports: [FluentButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <fluent-button
      #trigger
      [id]="triggerId"
      appearance="subtle"
      [icon]="triggerIcon()"
      [ariaLabel]="triggerAriaLabel()"
      aria-haspopup="dialog"
      [attr.aria-expanded]="open()"
      [attr.aria-controls]="open() ? surfaceId : null"
      (clicked)="toggle()"
    />
    @if (open()) {
      <div
        #surface
        class="fluent-popover-surface"
        role="dialog"
        tabindex="-1"
        [id]="surfaceId"
        [attr.aria-labelledby]="header() ? headerId : null"
        [attr.aria-label]="header() ? null : ariaLabel() || 'Popover'"
      >
        <div class="fluent-popover-header">
          <span [id]="headerId">{{ header() }}</span>
          <fluent-button appearance="transparent" size="small" icon="close" ariaLabel="Close" (clicked)="close(true)" />
        </div>
        <div class="fluent-popover-body"><ng-content /></div>
      </div>
    }
  `,
  host: { '[class]': 'classes()' },
  styles: [`
    :host { position: relative; display: inline-flex; font-family: var(--fontFamilyBase); }
    .fluent-popover-surface {
      position: absolute; top: calc(100% + 6px); inset-inline-start: 0; z-index: 300;
      width: 280px; padding: var(--spacingVerticalM) var(--spacingHorizontalM);
      background: var(--colorNeutralBackground1);
      border: var(--strokeWidthThin) solid var(--colorNeutralStroke1);
      border-radius: var(--borderRadiusLarge); box-shadow: var(--shadow16);
      animation: fluent-fade-in var(--durationNormal) var(--curveEasyEase);
    }
    :host(.fluent-popover-top) .fluent-popover-surface { top: auto; bottom: calc(100% + 6px); }
    :host(.fluent-popover-left) .fluent-popover-surface {
      top: 50%; right: calc(100% + 6px); left: auto; transform: translateY(-50%);
    }
    :host(.fluent-popover-right) .fluent-popover-surface {
      top: 50%; left: calc(100% + 6px); transform: translateY(-50%);
    }
    .fluent-popover-header { display: flex; align-items: center; justify-content: space-between; font-weight: var(--fontWeightSemibold); margin-bottom: var(--spacingVerticalXS); }
    .fluent-popover-body { font-size: var(--fontSizeBase300); color: var(--colorNeutralForeground2); }
  `],
})
export class FluentPopoverComponent {
  private readonly host = inject(ElementRef<HTMLElement>);
  private readonly trigger = viewChild('trigger', { read: ElementRef });
  private readonly surface = viewChild('surface', { read: ElementRef });

  readonly triggerId = fluentId('fluent-popover-trigger');
  readonly surfaceId = fluentId('fluent-popover');
  readonly headerId = fluentId('fluent-popover-header');
  readonly header = input('');
  readonly ariaLabel = input<string | undefined>(undefined);
  readonly triggerIcon = input('info');
  readonly position = input<'top' | 'bottom' | 'left' | 'right'>('bottom');
  readonly openChange = output<boolean>();

  readonly openSignal = signal(false);
  readonly open = this.openSignal.asReadonly();
  readonly classes = computed(() => `fluent-popover fluent-popover-${this.position()}`);
  readonly triggerAriaLabel = computed(() => this.ariaLabel() || this.header() || 'More information');

  @HostListener('document:pointerdown', ['$event'])
  onDocumentPointerDown(event: PointerEvent): void {
    if (!this.open()) return;
    const target = event.target as Node | null;
    if (target && !this.host.nativeElement.contains(target)) this.close(false);
  }

  @HostListener('document:keydown', ['$event'])
  onDocumentKeydown(event: KeyboardEvent): void {
    if (!this.open() || event.key !== 'Escape') return;
    event.preventDefault();
    event.stopPropagation();
    this.close(true);
  }

  toggle(): void {
    if (this.open()) {
      this.close(false);
    } else {
      this.openSignal.set(true);
      this.openChange.emit(true);
      setTimeout(() => this.focusSurface());
    }
  }

  close(restoreFocus: boolean): void {
    if (!this.open()) return;
    this.openSignal.set(false);
    this.openChange.emit(false);
    if (restoreFocus) {
      setTimeout(() => this.trigger()?.nativeElement.focus());
    }
  }

  private focusSurface(): void {
    const surface = this.surface()?.nativeElement as HTMLElement | undefined;
    surface?.focus();
  }
}
