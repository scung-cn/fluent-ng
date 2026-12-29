import { Component, ElementRef, inject } from '@angular/core';

@Component({
  selector: 'fluent-overlay-portal',
  standalone: true,
  template: '',
  styles: [`
    :host {
      position: fixed;
      inset: 0;
      z-index: 1000;
      pointer-events: none;
    }
    ::ng-deep > * {
      pointer-events: auto;
    }
  `],
})
export class FluentOverlayPortalComponent {
  readonly element = inject(ElementRef<HTMLElement>).nativeElement;

  attachToHost(): void {
    document.body.appendChild(this.element);
  }
}
