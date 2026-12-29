import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  computed,
  inject,
  input,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { FluentOption, fluentId } from '../../core/common';
import { FluentButtonComponent } from '../button/button.component';
import { FluentIconComponent } from '../icon/icon.component';

@Component({
  selector: 'fluent-menu',
  standalone: true,
  imports: [FluentButtonComponent, FluentIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <fluent-button
      #trigger
      [id]="triggerId"
      [appearance]="triggerAppearance()"
      [icon]="triggerIcon()"
      [label]="label()"
      [ariaLabel]="ariaLabel() ?? label()"
      [disabled]="disabled()"
      [attr.aria-haspopup]="'menu'"
      [attr.aria-expanded]="open()"
      [attr.aria-controls]="open() ? menuId : null"
      (clicked)="toggle()"
    />
    @if (open()) {
      <div class="fluent-menu-popover" role="menu" [id]="menuId" [attr.aria-labelledby]="triggerId" (keydown)="onMenuKeydown($event)">
        @for (item of items(); track item.value) {
          <button
            type="button"
            role="menuitem"
            class="fluent-menu-item"
            tabindex="-1"
            [disabled]="item.disabled"
            (click)="select(item)"
          >
            @if (item.description) { <fluent-icon [name]="item.description" [size]="16" /> }
            <span>{{ item.label }}</span>
          </button>
        }
      </div>
    }
  `,
  host: { '[class]': 'classes()', '(focusout)': 'onFocusOut($event)' },
  styles: [`
    :host { position: relative; display: inline-block; font-family: var(--fontFamilyBase); }
    .fluent-menu-popover {
      position: absolute; top: calc(100% + 4px); inset-inline-start: 0; z-index: 200;
      min-width: 180px; padding: var(--spacingVerticalXS) 0;
      background: var(--colorNeutralBackground1);
      border: var(--strokeWidthThin) solid var(--colorNeutralStroke1);
      border-radius: var(--borderRadiusMedium); box-shadow: var(--shadow16);
    }
    .fluent-menu-item {
      display: flex; align-items: center; gap: var(--spacingHorizontalS);
      width: 100%; min-height: 32px; padding: 0 var(--spacingHorizontalM);
      border: 0; background: transparent; color: var(--colorNeutralForeground1);
      font: inherit; font-size: var(--fontSizeBase300); text-align: start; cursor: pointer;
    }
    .fluent-menu-item:hover { background: var(--colorSubtleBackgroundHover); }
    .fluent-menu-item:disabled { color: var(--colorNeutralForegroundDisabled); cursor: not-allowed; }
  `],
})
export class FluentMenuComponent {
  private readonly trigger = viewChild('trigger', { read: ElementRef });
  readonly triggerId = fluentId('fluent-menu-trigger');
  readonly menuId = fluentId('fluent-menu');
  readonly items = input<FluentOption[]>([]);
  readonly label = input<string | undefined>(undefined);
  readonly ariaLabel = input<string | undefined>(undefined);
  readonly triggerIcon = input<string | undefined>(undefined);
  readonly triggerAppearance = input<'secondary' | 'primary' | 'subtle' | 'transparent'>('secondary');
  readonly disabled = input(false);
  readonly selected = output<string>();

  private readonly host = inject(ElementRef<HTMLElement>);
  private readonly openSignal = signal(false);
  private justOpened = false;
  open = this.openSignal.asReadonly();
  readonly classes = computed(() => 'fluent-menu');

  toggle(): void {
    if (this.disabled()) return;
    this.openSignal.update((value) => !value);
    if (this.openSignal()) {
      this.justOpened = true;
      setTimeout(() => {
        const item = this.host.nativeElement.querySelector('.fluent-menu-item:not(:disabled)') as HTMLElement | null;
        item?.focus();
        this.justOpened = false;
      });
    }
  }

  select(item: FluentOption): void {
    if (item.disabled) return;
    this.selected.emit(item.value);
    this.closeAndRestoreFocus();
  }

  onFocusOut(event: FocusEvent): void {
    if (this.justOpened) return;
    const next = event.relatedTarget as Node | null;
    if (next && this.host.nativeElement.contains(next)) return;
    if (next === null && document.activeElement === document.body && this.openSignal()) {
      this.trigger()?.nativeElement.focus();
      return;
    }
    this.openSignal.set(false);
  }

  onMenuKeydown(event: KeyboardEvent): void {
    const items = Array.from(
      this.host.nativeElement.querySelectorAll('.fluent-menu-item:not(:disabled)') as NodeListOf<HTMLButtonElement>,
    );
    if (!items.length) return;

    const current = items.indexOf(document.activeElement as HTMLButtonElement);
    let next: number | null = null;
    if (event.key === 'ArrowDown') next = (current + 1) % items.length;
    else if (event.key === 'ArrowUp') next = (current - 1 + items.length) % items.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = items.length - 1;
    else if (event.key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();
      this.closeAndRestoreFocus();
      return;
    } else if (event.key === 'Tab') {
      this.openSignal.set(false);
      return;
    }

    if (next === null) return;
    event.preventDefault();
    items[next].focus();
  }

  private closeAndRestoreFocus(): void {
    this.openSignal.set(false);
    setTimeout(() => this.trigger()?.nativeElement.focus());
  }
}
