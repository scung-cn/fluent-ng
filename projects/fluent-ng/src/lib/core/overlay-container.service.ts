import { EnvironmentInjector, Injectable, createComponent, inject } from '@angular/core';
import { FluentOverlayPortalComponent } from './overlay-portal.component';

@Injectable({ providedIn: 'root' })
export class FluentOverlayContainer {
  private readonly injector = inject(EnvironmentInjector);
  private portal?: FluentOverlayPortalComponent;

  get element(): HTMLElement {
    if (!this.portal) {
      const ref = createComponent(FluentOverlayPortalComponent, {
        environmentInjector: this.injector,
      });
      ref.instance.attachToHost();
      this.portal = ref.instance;
    }
    return this.portal.element;
  }
}
