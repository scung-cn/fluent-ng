import { ChangeDetectionStrategy, Component, ElementRef, computed, inject, input } from '@angular/core';

@Component({
  selector: 'a[fluentLink], fluent-link',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content />',
  host: {
    '[class]': 'classes()',
    '[attr.href]': 'href()',
    '[attr.target]': 'target()',
    '[attr.rel]': 'target() === "_blank" ? "noopener noreferrer" : null',
    '[attr.role]': '"link"',
    '[attr.tabindex]': 'disabled() ? -1 : 0',
    '[attr.aria-disabled]': 'disabled() || null',
    '(click)': 'onClick($event)',
    '(keydown)': 'onKeydown($event)',
  },
  styles: [`
    :host {
      color: var(--colorBrandForeground1);
      font-family: var(--fontFamilyBase);
      font-size: inherit;
      text-decoration: none;
      cursor: pointer;
      border-radius: var(--borderRadiusMedium);
      padding: 2px 4px;
      margin: -2px -4px;
    }
    :host(:hover) { color: var(--colorBrandForeground1Hover); text-decoration: underline; }
    :host(:active) { color: var(--colorBrandForeground1Pressed); }
    :host(:focus-visible) {
      outline: var(--strokeWidthThick) solid var(--colorStrokeFocus2);
      outline-offset: 1px;
    }
    :host(.fluent-link-disabled) {
      color: var(--colorNeutralForegroundDisabled);
      text-decoration: none;
      cursor: not-allowed;
      pointer-events: none;
    }
    :host(.fluent-link-inverted) { color: var(--colorNeutralForegroundOnBrand); }
    :host(.fluent-link-subtle) { color: var(--colorNeutralForeground2); }
    :host(.fluent-link-subtle:hover) { color: var(--colorNeutralForeground1); }
  `],
})
export class FluentLinkComponent {
  private readonly host = inject(ElementRef<HTMLElement>);

  readonly href = input<string | undefined>(undefined);
  readonly target = input<string | undefined>(undefined);
  readonly disabled = input(false);
  readonly appearance = input<'default' | 'subtle' | 'inverted'>('default');

  readonly classes = computed(() => [
    'fluent-focus-ring',
    'fluent-link',
    this.appearance() !== 'default' ? `fluent-link-${this.appearance()}` : '',
    this.disabled() ? 'fluent-link-disabled' : '',
  ].filter(Boolean).join(' '));

  onClick(event: Event): void {
    if (!this.disabled()) return;
    event.preventDefault();
    event.stopImmediatePropagation();
  }

  onKeydown(event: KeyboardEvent): void {
    if (event.key !== 'Enter' || this.disabled()) return;
    event.preventDefault();

    if (this.host.nativeElement.tagName === 'A') {
      this.host.nativeElement.click();
      return;
    }

    const href = this.href();
    if (!href) {
      this.host.nativeElement.click();
      return;
    }

    if (this.target() === '_blank') {
      window.open(href, '_blank', 'noopener,noreferrer');
    } else {
      window.location.assign(href);
    }
  }
}
