import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  OnDestroy,
  computed,
  effect,
  input,
  signal,
  viewChild,
} from '@angular/core';
import { FluentIntent, fluentId } from '../../core/common';
import { FluentLabelComponent } from '../label/label.component';

@Component({
  selector: 'fluent-field',
  standalone: true,
  imports: [FluentLabelComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (label()) {
      <fluent-label [for]="resolvedForId()" [required]="required()" [size]="size()">
        {{ label() }}
      </fluent-label>
    }
    <div #control class="fluent-field-control">
      <ng-content />
    </div>
    @if (hint()) {
      <div class="fluent-field-hint" [id]="hintId">{{ hint() }}</div>
    }
    @if (validationMessage()) {
      <div
        class="fluent-field-message"
        [id]="messageId"
        [attr.data-intent]="validationState()"
        [attr.role]="validationState() === 'error' ? 'alert' : 'status'"
      >
        {{ validationMessage() }}
      </div>
    }
  `,
  host: { '[class]': 'classes()' },
  styles: [`
    :host { display: flex; flex-direction: column; font-family: var(--fontFamilyBase); }
    :host(.fluent-field-horizontal) { display: grid; grid-template-columns: minmax(120px, 1fr) 2fr; align-items: start; gap: var(--spacingHorizontalM); }
    :host(.fluent-field-horizontal) .fluent-field-control { grid-column: 2; grid-row: 1; }
    .fluent-field-hint { margin-top: var(--spacingVerticalXS); font-size: var(--fontSizeBase200); color: var(--colorNeutralForeground3); }
    .fluent-field-message { margin-top: var(--spacingVerticalXS); font-size: var(--fontSizeBase200); display: flex; align-items: center; gap: 4px; }
    .fluent-field-message[data-intent="error"] { color: var(--colorPaletteRedForeground1); }
    .fluent-field-message[data-intent="warning"] { color: var(--colorPaletteDarkOrangeForeground1); }
    .fluent-field-message[data-intent="success"] { color: var(--colorPaletteGreenForeground1); }
    .fluent-field-message[data-intent="info"] { color: var(--colorBrandForeground1); }
  `],
})
export class FluentFieldComponent implements AfterViewInit, OnDestroy {
  private readonly control = viewChild('control', { read: ElementRef });
  private readonly fallbackControlId = fluentId('fluent-field-control');
  private observer: MutationObserver | null = null;
  private readonly describedTargets = new Map<HTMLElement, string | null>();
  private readonly assignedIds = new Set<HTMLElement>();

  readonly hintId = fluentId('fluent-field-hint');
  readonly messageId = fluentId('fluent-field-message');
  readonly resolvedForId = signal<string | undefined>(undefined);
  readonly label = input<string | undefined>(undefined);
  readonly forId = input<string | undefined>(undefined, { alias: 'for' });
  readonly hint = input<string | undefined>(undefined);
  readonly validationMessage = input<string | undefined>(undefined);
  readonly validationState = input<FluentIntent>('error');
  readonly required = input(false);
  readonly orientation = input<'vertical' | 'horizontal'>('vertical');
  readonly size = input<'small' | 'medium'>('medium');

  readonly classes = computed(() => `fluent-field fluent-field-${this.orientation()}`);

  constructor() {
    effect(() => {
      this.forId();
      this.hint();
      this.validationMessage();
      this.validationState();
      queueMicrotask(() => this.syncDescription());
    });
  }

  ngAfterViewInit(): void {
    const control = this.control()?.nativeElement as HTMLElement | undefined;
    if (!control) return;
    this.observer = new MutationObserver(() => this.syncDescription());
    this.observer.observe(control, { childList: true, subtree: true, attributes: true, attributeFilter: ['id'] });
    this.syncDescription();
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
    this.restoreTargets(Array.from(this.describedTargets.keys()));
    for (const element of this.assignedIds) {
      if (element.id === this.fallbackControlId) element.removeAttribute('id');
    }
  }

  private syncDescription(): void {
    const control = this.control()?.nativeElement as HTMLElement | undefined;
    if (!control) return;
    const target = this.findTarget(control);
    const targets = target ? [target] : [];
    const current = new Set(targets);
    this.restoreTargets(Array.from(this.describedTargets.keys()).filter((element) => !current.has(element)));

    if (!target) {
      this.resolvedForId.set(this.forId());
      return;
    }

    if (!target.id) {
      target.id = this.fallbackControlId;
      this.assignedIds.add(target);
    }
    this.resolvedForId.set(target.id);

    const original = this.describedTargets.has(target)
      ? this.describedTargets.get(target) ?? null
      : target.getAttribute('aria-describedby');
    this.describedTargets.set(target, original);
    const tokens = (original ?? '').split(/\s+/).filter(Boolean);
    if (this.hint() && !tokens.includes(this.hintId)) tokens.push(this.hintId);
    if (this.validationMessage() && !tokens.includes(this.messageId)) tokens.push(this.messageId);
    if (tokens.length) target.setAttribute('aria-describedby', tokens.join(' '));
    else target.removeAttribute('aria-describedby');
  }

  private findTarget(control: HTMLElement): HTMLElement | null {
    const forId = this.forId();
    if (forId) {
      const scoped = Array.from(control.querySelectorAll('[id]') as NodeListOf<HTMLElement>)
        .find((element) => element.id === forId);
      return scoped ?? document.getElementById(forId);
    }

    const nativeControl = control.querySelector('input:not([type="hidden"]), select, textarea') as HTMLElement | null;
    if (nativeControl) return nativeControl;
    return control.querySelector(
      '[role="combobox"], [role="textbox"], [role="spinbutton"], [role="checkbox"], [role="switch"], [role="slider"]',
    ) as HTMLElement | null;
  }

  private restoreTargets(targets: HTMLElement[]): void {
    for (const target of targets) {
      const original = this.describedTargets.get(target);
      if (original === null || original === undefined) target.removeAttribute('aria-describedby');
      else target.setAttribute('aria-describedby', original);
      this.describedTargets.delete(target);
    }
  }
}
