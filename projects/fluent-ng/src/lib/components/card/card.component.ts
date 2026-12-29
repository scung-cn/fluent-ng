import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  computed,
  inject,
  input,
  linkedSignal,
  output,
} from '@angular/core';

@Component({
  selector: 'fluent-card',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content />',
  host: {
    '[class]': 'classes()',
    '[attr.role]': 'selectable() ? "button" : null',
    '[attr.tabindex]': 'selectable() && !disabled() ? 0 : selectable() ? -1 : null',
    '[attr.aria-pressed]': 'selectable() ? currentSelected() : null',
    '[attr.aria-disabled]': 'selectable() && disabled() ? true : null',
    '(click)': 'onClick($event)',
    '(keydown)': 'onKeydown($event)',
  },
  styles: [`
    :host {
      display: block;
      background: var(--colorNeutralBackground1);
      border: var(--strokeWidthThin) solid var(--colorNeutralStroke1);
      border-radius: var(--borderRadiusLarge);
      padding: var(--spacingVerticalL) var(--spacingHorizontalL);
      box-shadow: var(--shadow2);
      color: var(--colorNeutralForeground1);
      transition: box-shadow var(--durationNormal) var(--curveEasyEase),
                  border-color var(--durationNormal) var(--curveEasyEase);
    }
    :host(.fluent-card-filled) {
      border-color: transparent;
      background: var(--colorNeutralBackground2);
      box-shadow: none;
    }
    :host(.fluent-card-outline) { box-shadow: none; }
    :host(.fluent-card-selectable) { cursor: pointer; }
    :host(.fluent-card-selectable:hover) {
      border-color: var(--colorNeutralStroke1Hover);
      box-shadow: var(--shadow4);
    }
    :host(.fluent-card-selected) {
      border-color: var(--colorCompoundBrandStroke);
      box-shadow: inset 0 0 0 1px var(--colorCompoundBrandStroke);
    }
    :host(.fluent-card-disabled) {
      opacity: 0.5;
      cursor: not-allowed;
      pointer-events: none;
    }
  `],
})
export class FluentCardComponent {
  private readonly host = inject(ElementRef<HTMLElement>);

  readonly appearance = input<'filled' | 'outline' | 'elevated'>('elevated');
  readonly selectable = input(false);
  readonly selected = input(false);
  readonly disabled = input(false);
  readonly selectedChange = output<boolean>();
  private readonly localSelected = linkedSignal(() => this.selected());
  readonly currentSelected = computed(() => this.localSelected());

  readonly classes = computed(() => [
    'fluent-card',
    `fluent-card-${this.appearance()}`,
    this.selectable() ? 'fluent-card-selectable' : '',
    this.currentSelected() ? 'fluent-card-selected' : '',
    this.disabled() ? 'fluent-card-disabled' : '',
  ].filter(Boolean).join(' '));

  onClick(event: MouseEvent): void {
    if (!this.selectable() || this.disabled()) return;
    const target = event.target as Element | null;
    const interactive = target?.closest('a, button, input, select, textarea, [role="button"], [role="link"]');
    if (interactive && interactive !== this.host.nativeElement) return;
    this.toggleSelection();
  }

  onKeydown(event: KeyboardEvent): void {
    if (!this.selectable() || this.disabled() || event.target !== this.host.nativeElement) return;
    if (event.key !== 'Enter' && event.key !== ' ') return;
    event.preventDefault();
    this.toggleSelection();
  }

  private toggleSelection(): void {
    const next = !this.currentSelected();
    this.localSelected.set(next);
    this.selectedChange.emit(next);
  }
}
