import { AfterViewChecked, ChangeDetectionStrategy, Component, ElementRef, computed, input, output, viewChild } from '@angular/core';
import { FluentButtonComponent } from '../button/button.component';
import { FluentIconComponent } from '../icon/icon.component';

@Component({
  selector: 'fluent-dialog',
  standalone: true,
  imports: [FluentButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (open()) {
      <div class="fluent-dialog-backdrop" (click)="onBackdropClick()">
        <div
          #dialogEl
          class="fluent-dialog-surface"
          [attr.role]="type() === 'alert' ? 'alertdialog' : 'dialog'"
          [attr.aria-modal]="type() !== 'non-modal'"
          [attr.aria-labelledby]="titleId"
          tabindex="-1"
          (click)="$event.stopPropagation()"
          (keydown.escape)="onEscape()"
          (keydown)="onKeydown($event)"
        >
          <header class="fluent-dialog-header">
            <h2 [id]="titleId">{{ title() }}</h2>
            @if (type() !== 'alert') {
              <fluent-button appearance="transparent" size="small" icon="close" ariaLabel="Close" (clicked)="dismiss()" />
            }
          </header>
          <div class="fluent-dialog-body"><ng-content /></div>
          <footer class="fluent-dialog-footer">
            <ng-content select="[fluentDialogActions]" />
            @if (!hasFooterActions()) {
              <fluent-button appearance="secondary" (clicked)="dismiss()">Cancel</fluent-button>
              <fluent-button appearance="primary" (clicked)="confirm()">Confirm</fluent-button>
            }
          </footer>
        </div>
      </div>
    }
  `,
  styles: [`
    .fluent-dialog-backdrop {
      position: fixed; inset: 0; z-index: 1000;
      display: flex; align-items: center; justify-content: center;
      padding: var(--spacingHorizontalL);
      background: rgba(0, 0, 0, 0.45);
      font-family: var(--fontFamilyBase);
    }
    :host(.fluent-dialog-non-modal) .fluent-dialog-backdrop { background: transparent; pointer-events: none; }
    :host(.fluent-dialog-non-modal) .fluent-dialog-surface { pointer-events: auto; }
    .fluent-dialog-surface {
      display: flex; flex-direction: column;
      width: min(100%, 448px); max-height: 90vh;
      background: var(--colorNeutralBackground1);
      border: var(--strokeWidthThin) solid var(--colorNeutralStroke1);
      border-radius: var(--borderRadiusXLarge);
      box-shadow: var(--shadow28);
      color: var(--colorNeutralForeground1);
      animation: fluent-fade-in var(--durationNormal) var(--curveEasyEase);
      outline: none;
    }
    .fluent-dialog-header {
      display: flex; align-items: center; justify-content: space-between; gap: var(--spacingHorizontalM);
      padding: var(--spacingHorizontalL) var(--spacingHorizontalL) var(--spacingVerticalS);
    }
    .fluent-dialog-header h2 { margin: 0; font-size: var(--fontSizeBase500); font-weight: var(--fontWeightSemibold); line-height: var(--lineHeightBase500); }
    .fluent-dialog-body { padding: 0 var(--spacingHorizontalL) var(--spacingVerticalL); overflow-y: auto; font-size: var(--fontSizeBase300); color: var(--colorNeutralForeground2); }
    .fluent-dialog-footer {
      display: flex; justify-content: flex-end; gap: var(--spacingHorizontalS);
      padding: var(--spacingVerticalM) var(--spacingHorizontalL);
      border-top: var(--strokeWidthThin) solid var(--colorNeutralStroke1);
    }
  `],
})
export class FluentDialogComponent implements AfterViewChecked {
  private readonly dialogEl = viewChild<ElementRef<HTMLElement>>('dialogEl');
  private previouslyFocused: HTMLElement | null = null;
  private wasOpen = false;

  private static readonly focusableSelector =
    'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

  readonly open = input(false);
  readonly title = input.required<string>();
  readonly type = input<'modal' | 'non-modal' | 'alert'>('modal');
  readonly closeOnBackdrop = input(true);
  readonly openChange = output<boolean>();
  readonly dismissed = output<void>();
  readonly confirmed = output<void>();
  readonly titleId = `fluent-dialog-title-${Math.random().toString(36).slice(2, 8)}`;

  readonly classes = computed(() => `fluent-dialog fluent-dialog-${this.type()}`);

  ngAfterViewChecked(): void {
    const surface = this.dialogEl()?.nativeElement;
    if (this.open() && !this.wasOpen && surface) {
      this.previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      const focusable = surface.querySelector<HTMLElement>(FluentDialogComponent.focusableSelector);
      (focusable ?? surface).focus();
    } else if (!this.open() && this.wasOpen) {
      this.previouslyFocused?.focus();
      this.previouslyFocused = null;
    }
    this.wasOpen = this.open();
  }

  onKeydown(event: KeyboardEvent): void {
    if (event.key === 'Escape') {
      this.onEscape();
      return;
    }
    if (event.key !== 'Tab' || this.type() === 'non-modal') return;
    const surface = this.dialogEl()?.nativeElement;
    if (!surface) return;
    const focusable = Array.from(surface.querySelectorAll<HTMLElement>(FluentDialogComponent.focusableSelector))
      .filter((element) => element.offsetParent !== null);
    if (focusable.length === 0) {
      event.preventDefault();
      surface.focus();
      return;
    }
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    const active = document.activeElement;
    if (event.shiftKey && (active === first || active === surface)) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && active === last) {
      event.preventDefault();
      first.focus();
    }
  }

  hasFooterActions(): boolean {
    return this.dialogEl()?.nativeElement.querySelector('[fluentDialogActions]') !== null;
  }

  onBackdropClick(): void {
    if (this.type() !== 'alert' && this.closeOnBackdrop()) this.dismiss();
  }

  onEscape(): void {
    if (this.type() !== 'alert') this.dismiss();
  }

  dismiss(): void {
    this.openChange.emit(false);
    this.dismissed.emit();
  }

  confirm(): void {
    this.openChange.emit(false);
    this.confirmed.emit();
  }
}
