import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  OnDestroy,
  computed,
  effect,
  inject,
  input,
  signal,
  viewChild,
} from '@angular/core';
import { fluentId } from '../../core/common';

@Component({
  selector: 'fluent-tooltip',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <span #anchor class="fluent-tooltip-anchor"><ng-content /></span>
    <span
      role="tooltip"
      class="fluent-tooltip-bubble"
      [class.fluent-tooltip-visible]="visible()"
      [id]="tooltipId"
    >{{ content() }}</span>
  `,
  host: {
    '[class]': 'classes()',
    '(mouseenter)': 'show()',
    '(mouseleave)': 'hide()',
    '(focusin)': 'show()',
    '(focusout)': 'hide()',
  },
  styles: [`
    :host { position: relative; display: inline-flex; font-family: var(--fontFamilyBase); }
    .fluent-tooltip-anchor { display: inline-flex; }
    .fluent-tooltip-bubble {
      position: absolute; z-index: 400; pointer-events: none;
      padding: 4px 8px; border-radius: var(--borderRadiusSmall);
      background: var(--colorNeutralBackground1);
      border: var(--strokeWidthThin) solid var(--colorNeutralStroke1);
      box-shadow: var(--shadow8);
      color: var(--colorNeutralForeground1); font-size: var(--fontSizeBase200);
      white-space: nowrap; opacity: 0; visibility: hidden;
      transition: opacity var(--durationFaster) var(--curveEasyEase);
    }
    .fluent-tooltip-bubble.fluent-tooltip-visible { opacity: 1; visibility: visible; }
    :host(.fluent-tooltip-bottom) .fluent-tooltip-bubble { top: calc(100% + 6px); left: 50%; transform: translateX(-50%); }
    :host(.fluent-tooltip-top) .fluent-tooltip-bubble { bottom: calc(100% + 6px); left: 50%; transform: translateX(-50%); }
    :host(.fluent-tooltip-right) .fluent-tooltip-bubble { left: calc(100% + 6px); top: 50%; transform: translateY(-50%); }
    :host(.fluent-tooltip-left) .fluent-tooltip-bubble { right: calc(100% + 6px); top: 50%; transform: translateY(-50%); }
  `],
})
export class FluentTooltipComponent implements AfterViewInit, OnDestroy {
  private readonly anchor = viewChild('anchor', { read: ElementRef });
  private observer: MutationObserver | null = null;
  private readonly describedTargets = new Map<HTMLElement, string | null>();

  readonly tooltipId = fluentId('fluent-tooltip');
  readonly content = input.required<string>();
  readonly position = input<'top' | 'bottom' | 'left' | 'right'>('top');
  readonly disabled = input(false);

  private readonly shown = signal(false);
  visible = computed(() => this.shown() && !this.disabled());
  readonly classes = computed(() => `fluent-tooltip fluent-tooltip-${this.position()}`);

  show(): void { this.shown.set(true); }
  hide(): void { this.shown.set(false); }

  constructor() {
    effect(() => {
      this.disabled();
      queueMicrotask(() => this.syncAssociation());
    });
  }

  ngAfterViewInit(): void {
    const anchor = this.anchor()?.nativeElement as HTMLElement | undefined;
    if (!anchor) return;
    this.observer = new MutationObserver(() => this.syncAssociation());
    this.observer.observe(anchor, { childList: true, subtree: true });
    this.syncAssociation();
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
    this.restoreTargets(Array.from(this.describedTargets.keys()));
  }

  private syncAssociation(): void {
    const anchor = this.anchor()?.nativeElement as HTMLElement | undefined;
    if (!anchor) return;
    if (this.disabled()) {
      this.restoreTargets(Array.from(this.describedTargets.keys()));
      return;
    }

    const targets = Array.from(
      anchor.querySelectorAll('a[href], button, input, select, textarea, [tabindex], [contenteditable="true"]') as NodeListOf<HTMLElement>,
    ).filter((element) => element.tabIndex >= 0);
    const current = new Set(targets);
    this.restoreTargets(Array.from(this.describedTargets.keys()).filter((element) => !current.has(element)));

    for (const target of targets) {
      const original = this.describedTargets.has(target)
        ? this.describedTargets.get(target) ?? null
        : target.getAttribute('aria-describedby');
      this.describedTargets.set(target, original);
      const tokens = (original ?? '').split(/\s+/).filter(Boolean);
      if (!tokens.includes(this.tooltipId)) tokens.push(this.tooltipId);
      target.setAttribute('aria-describedby', tokens.join(' '));
    }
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
