import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { FluentIconRegistry } from '../../core/icon-registry.service';

@Component({
  selector: 'fluent-icon',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <svg
      [attr.width]="size()"
      [attr.height]="size()"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      [innerHTML]="markup()"
    ></svg>
  `,
  styles: [`
    :host {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex: none;
      line-height: 0;
      color: inherit;
    }
  `],
})
export class FluentIconComponent {
  private readonly registry = inject(FluentIconRegistry);
  private readonly sanitizer = inject(DomSanitizer);

  readonly name = input.required<string>();
  readonly size = input<number>(20);

  readonly markup = computed(() => {
    this.registry.version();
    return this.sanitizer.bypassSecurityTrustHtml(this.registry.get(this.name()));
  });
}
