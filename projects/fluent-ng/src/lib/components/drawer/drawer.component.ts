import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  HostListener,
  computed,
  effect,
  inject,
  input,
  output,
  viewChild,
} from '@angular/core';
import { fluentId } from '../../core/common';
import { FluentButtonComponent } from '../button/button.component';

@Component({
  selector: 'fluent-drawer',
  standalone: true,
  imports: [FluentButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (open()) {
      <div class="fluent-drawer-backdrop" (click)="onBackdropClick()">
        <aside
          #surface
          class="fluent-drawer-surface"
          role="dialog"
          aria-modal="true"
          tabindex="-1"
          [attr.aria-labelledby]="titleId"
          (click)="$event.stopPropagation()"
          (keydown)="onSurfaceKeydown($event)"
        >
          <header class="fluent-drawer-header">
            <h2 [id]="titleId">{{ title() }}</h2>
            <fluent-button appearance="transparent" size="small" icon="close" ariaLabel="Close" (clicked)="requestClose()" />
          </header>
          <div class="fluent-drawer-body"><ng-content /></div>
          <footer class="fluent-drawer-footer">
            <ng-content select="[fluentDrawerActions]" />
          </footer>
        </aside>
      </div>
    }
  `,
  styles: [`
    .fluent-drawer-backdrop {
      position: fixed; inset: 0; z-index: 1000; display: flex; background: rgba(0, 0, 0, 0.4);
      font-family: var(--fontFamilyBase);
    }
    :host(.fluent-drawer-start) .fluent-drawer-backdrop { justify-content: flex-start; }
    :host(.fluent-drawer-end) .fluent-drawer-backdrop { justify-content: flex-end; }
    .fluent-drawer-surface {
      display: flex; flex-direction: column; width: min(100%, 360px); height: 100%;
      background: var(--colorNeutralBackground1); border-inline-start: var(--strokeWidthThin) solid var(--colorNeutralStroke1);
      box-shadow: var(--shadow28); color: var(--colorNeutralForeground1);
    }
    :host(.fluent-drawer-start) .fluent-drawer-surface { border-inline-start: 0; border-inline-end: var(--strokeWidthThin) solid var(--colorNeutralStroke1); }
    .fluent-drawer-header { display: flex; align-items: center; justify-content: space-between; padding: var(--spacingVerticalL) var(--spacingHorizontalL); }
    .fluent-drawer-header h2 { margin: 0; font-size: var(--fontSizeBase500); font-weight: var(--fontWeightSemibold); }
    .fluent-drawer-body { flex: 1; overflow-y: auto; padding: 0 var(--spacingHorizontalL) var(--spacingVerticalL); color: var(--colorNeutralForeground2); font-size: var(--fontSizeBase300); }
    .fluent-drawer-footer { display: flex; justify-content: flex-end; gap: var(--spacingHorizontalS); padding: var(--spacingVerticalM) var(--spacingHorizontalL); border-top: var(--strokeWidthThin) solid var(--colorNeutralStroke1); }
  `],
})
export class FluentDrawerComponent {
  private readonly host = inject(ElementRef<HTMLElement>);
  private readonly surface = viewChild('surface', { read: ElementRef });
  private previouslyFocused: HTMLElement | null = null;
  private wasOpen = false;

  readonly titleId = fluentId('fluent-drawer-title');
  readonly open = input(false);
  readonly title = input.required<string>();
  readonly position = input<'start' | 'end'>('end');
  readonly openChange = output<boolean>();

  readonly classes = computed(() => `fluent-drawer fluent-drawer-${this.position()}`);

  constructor() {
    effect(() => {
      const open = this.open();
      if (open && !this.wasOpen) {
        this.previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
        setTimeout(() => this.focusInitial());
      } else if (!open && this.wasOpen) {
        setTimeout(() => this.restoreFocus());
      }
      this.wasOpen = open;
    });
  }

  @HostListener('document:keydown', ['$event'])
  onDocumentKeydown(event: KeyboardEvent): void {
    if (!this.open() || event.key !== 'Escape') return;
    event.preventDefault();
    event.stopPropagation();
    this.requestClose();
  }

  onBackdropClick(): void { this.requestClose(); }

  requestClose(): void {
    this.openChange.emit(false);
  }

  onSurfaceKeydown(event: KeyboardEvent): void {
    if (event.key !== 'Tab') return;
    const focusable = this.focusableElements();
    if (!focusable.length) {
      event.preventDefault();
      this.surface()?.nativeElement.focus();
      return;
    }

    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    const active = document.activeElement;
    if (event.shiftKey && (active === first || !this.host.nativeElement.contains(active))) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && (active === last || !this.host.nativeElement.contains(active))) {
      event.preventDefault();
      first.focus();
    }
  }

  private focusInitial(): void {
    const surface = this.surface()?.nativeElement as HTMLElement | undefined;
    if (!surface) return;
    this.focusableElements()[0]?.focus();
    if (!surface.contains(document.activeElement)) surface.focus();
  }

  private restoreFocus(): void {
    if (this.previouslyFocused?.isConnected) this.previouslyFocused.focus();
    this.previouslyFocused = null;
  }

  private focusableElements(): HTMLElement[] {
    const surface = this.surface()?.nativeElement as HTMLElement | undefined;
    if (!surface) return [];
    return Array.from(surface.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
    )).filter((element) => !element.hasAttribute('hidden') && element.getAttribute('aria-hidden') !== 'true');
  }
}
