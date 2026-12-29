import { ChangeDetectionStrategy, Component, ElementRef, computed, inject, input, output } from '@angular/core';
import { FluentAppearance, FluentSize } from '../../core/common';
import { FluentIconComponent } from '../icon/icon.component';

@Component({
  selector: 'button[fluentButton], fluent-button',
  standalone: true,
  imports: [FluentIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (icon() && iconPosition() === 'before') {
      <fluent-icon [name]="icon()!" [size]="iconSize()" class="fluent-button-icon" />
    }
    @if (label()) {
      <span class="fluent-button-label">{{ label() }}</span>
    } @else {
      <ng-content />
    }
    @if (iconAfter()) {
      <fluent-icon [name]="iconAfter()!" [size]="iconSize()" class="fluent-button-icon-after" />
    } @else if (icon() && iconPosition() === 'after') {
      <fluent-icon [name]="icon()!" [size]="iconSize()" class="fluent-button-icon-after" />
    }
  `,
  host: {
    '[class]': 'hostClasses()',
    '[attr.type]': 'type()',
    '[attr.disabled]': 'disabled() || null',
    '[attr.aria-disabled]': 'disabled() || null',
    '[attr.role]': '"button"',
    '[attr.tabindex]': 'disabled() ? -1 : 0',
    '[attr.aria-pressed]': 'pressed() === null ? null : pressed()',
    '[attr.aria-label]': 'ariaLabel()',
    '(click)': 'handleClick($event)',
    '(keydown)': 'onKeydown($event)',
  },
  styles: [`
    :host {
      --button-height: 32px;
      --button-padding: 12px;
      --button-font-size: var(--fontSizeBase300);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: var(--spacingHorizontalS);
      min-height: var(--button-height);
      padding: 0 var(--button-padding);
      border: var(--strokeWidthThin) solid transparent;
      border-radius: var(--borderRadiusMedium);
      font-family: var(--fontFamilyBase);
      font-size: var(--button-font-size);
      font-weight: var(--fontWeightSemibold);
      line-height: var(--lineHeightBase300);
      cursor: pointer;
      user-select: none;
      text-decoration: none;
      white-space: nowrap;
      transition: background-color var(--durationFaster) var(--curveEasyEase),
                  border-color var(--durationFaster) var(--curveEasyEase),
                  color var(--durationFaster) var(--curveEasyEase);
      background: var(--colorSubtleBackground);
      color: var(--colorNeutralForeground1);
    }
    :host(:focus-visible) {
      outline: var(--strokeWidthThick) solid var(--colorStrokeFocus2);
      outline-offset: 2px;
    }
    :host(.fluent-button-small) {
      --button-height: 24px;
      --button-padding: 8px;
      --button-font-size: var(--fontSizeBase200);
    }
    :host(.fluent-button-large) {
      --button-height: 40px;
      --button-padding: 16px;
      --button-font-size: var(--fontSizeBase400);
    }
    :host(.fluent-button-primary) {
      background: var(--colorBrandBackground);
      color: var(--colorNeutralForegroundOnBrand);
    }
    :host(.fluent-button-primary:hover:not(:disabled):not(.fluent-button-disabled)) {
      background: var(--colorBrandBackgroundHover);
    }
    :host(.fluent-button-primary:active:not(:disabled):not(.fluent-button-disabled)) {
      background: var(--colorBrandBackgroundPressed);
    }
    :host(.fluent-button-secondary),
    :host(.fluent-button-outline) {
      background: var(--colorNeutralBackground1);
      border-color: var(--colorNeutralStroke1);
      color: var(--colorNeutralForeground1);
    }
    :host(.fluent-button-secondary:hover:not(:disabled):not(.fluent-button-disabled)),
    :host(.fluent-button-outline:hover:not(:disabled):not(.fluent-button-disabled)) {
      background: var(--colorNeutralBackground1Hover);
      border-color: var(--colorNeutralStroke1Hover);
    }
    :host(.fluent-button-secondary:active:not(:disabled):not(.fluent-button-disabled)),
    :host(.fluent-button-outline:active:not(:disabled):not(.fluent-button-disabled)) {
      background: var(--colorNeutralBackground1Pressed);
      border-color: var(--colorNeutralStroke1Pressed);
    }
    :host(.fluent-button-subtle:hover:not(:disabled):not(.fluent-button-disabled)) {
      background: var(--colorSubtleBackgroundHover);
    }
    :host(.fluent-button-subtle:active:not(:disabled):not(.fluent-button-disabled)) {
      background: var(--colorSubtleBackgroundPressed);
    }
    :host(.fluent-button-transparent),
    :host(.fluent-button-transparent:hover:not(:disabled):not(.fluent-button-disabled)) {
      background: transparent;
      color: var(--colorBrandForeground1);
    }
    :host(.fluent-button-inverted) {
      background: var(--colorNeutralForegroundOnBrand);
      color: var(--colorNeutralBackground1);
    }
    :host(.fluent-button-checked) {
      background: var(--colorNeutralBackground1Selected);
      border-color: var(--colorCompoundBrandStroke);
      box-shadow: inset 0 0 0 1px var(--colorCompoundBrandStroke);
    }
    :host(.fluent-button-danger) {
      background: var(--colorPaletteRedBackground3);
      color: var(--colorNeutralForegroundOnBrand);
    }
    :host(.fluent-button-danger:hover:not(:disabled):not(.fluent-button-disabled)) {
      filter: brightness(0.92);
    }
    :host(:disabled),
    :host(.fluent-button-disabled) {
      background: var(--colorNeutralBackgroundDisabled);
      color: var(--colorNeutralForegroundDisabled);
      border-color: var(--colorNeutralStrokeDisabled);
      cursor: not-allowed;
    }
    :host(.fluent-button-circular) { border-radius: var(--borderRadiusCircular); }
    :host(.fluent-button-square) { border-radius: 0; }
    :host(.fluent-button-icon-only) {
      padding: 0;
      width: var(--button-height);
    }
    :host(.fluent-button-icon-only) .fluent-button-label {
      position: absolute;
      width: 1px;
      height: 1px;
      padding: 0;
      margin: -1px;
      overflow: hidden;
      clip-path: inset(50%);
      white-space: nowrap;
      border: 0;
    }
    .fluent-button-icon, .fluent-button-icon-after {
      font-size: 0;
    }
  `],
})
export class FluentButtonComponent {
  private readonly host = inject(ElementRef<HTMLElement>);

  readonly appearance = input<FluentAppearance>('secondary');
  readonly size = input<FluentSize>('medium');
  readonly shape = input<'rounded' | 'circular' | 'square'>('rounded');
  readonly type = input<'button' | 'submit' | 'reset'>('button');
  readonly disabled = input(false);
  readonly pressed = input<boolean | null>(null);
  readonly icon = input<string | undefined>(undefined);
  readonly iconAfter = input<string | undefined>(undefined);
  readonly iconPosition = input<'before' | 'after'>('before');
  readonly label = input<string | undefined>(undefined);
  readonly ariaLabel = input<string | undefined>(undefined);
  readonly danger = input(false);
  readonly clicked = output<MouseEvent>();

  readonly hostClasses = computed(() => [
    'fluent-focus-ring',
    'fluent-button',
    `fluent-button-${this.appearance()}`,
    `fluent-button-${this.size()}`,
    this.shape() !== 'rounded' ? `fluent-button-${this.shape()}` : '',
    this.pressed() === true ? 'fluent-button-checked' : '',
    this.danger() ? 'fluent-button-danger' : '',
    this.disabled() ? 'fluent-button-disabled' : '',
    (this.icon() || this.iconAfter()) && !this.label() ? 'fluent-button-icon-only' : '',
  ].filter(Boolean).join(' '));

  readonly iconSize = computed(() => this.size() === 'small' ? 16 : this.size() === 'large' ? 24 : 20);

  handleClick(event: MouseEvent): void {
    if (this.disabled()) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }
    this.clicked.emit(event);
  }

  onKeydown(event: KeyboardEvent): void {
    if (this.disabled()) return;
    if (this.host.nativeElement.tagName === 'BUTTON') return;
    if (event.target !== event.currentTarget) return;
    if (event.key !== 'Enter' && event.key !== ' ') return;
    event.preventDefault();
    this.clicked.emit(new MouseEvent('click', { bubbles: true, cancelable: true }));
  }
}
