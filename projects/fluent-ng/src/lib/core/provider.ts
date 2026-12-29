import { Directive, ElementRef, Input, OnChanges, inject } from '@angular/core';

export type FluentTheme = 'light' | 'dark' | 'high-contrast';
export type FluentDirection = 'ltr' | 'rtl';

@Directive({
  selector: '[fluentProvider], fluent-provider',
  host: {
    class: 'fluent-provider',
    '[class.fluent-theme-light]': 'theme === "light"',
    '[class.fluent-theme-dark]': 'theme === "dark"',
    '[class.fluent-theme-high-contrast]': 'theme === "high-contrast"',
    '[attr.dir]': 'dir',
  },
})
export class FluentProviderDirective implements OnChanges {
  private readonly host = inject(ElementRef<HTMLElement>);

  @Input() theme: FluentTheme = 'light';
  @Input() dir: FluentDirection = 'ltr';

  ngOnChanges(): void {
    this.host.nativeElement.classList.remove('fluent-theme-light', 'fluent-theme-dark', 'fluent-theme-high-contrast');
    this.host.nativeElement.classList.add(`fluent-theme-${this.theme}`);
  }
}
