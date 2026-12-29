import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { FluentIntent } from '../../core/common';
import { FluentButtonComponent } from '../button/button.component';
import { FluentIconComponent } from '../icon/icon.component';

@Component({
  selector: 'fluent-toast',
  standalone: true,
  imports: [FluentButtonComponent, FluentIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <fluent-icon [name]="iconName()" [size]="20" />
    <div class="fluent-toast-body">
      @if (title()) { <div class="fluent-toast-title">{{ title() }}</div> }
      <div>{{ message() }}</div>
    </div>
    @if (actionLabel()) {
      <fluent-button appearance="transparent" size="small" (clicked)="action.emit()">{{ actionLabel() }}</fluent-button>
    }
    @if (dismissible()) {
      <fluent-button appearance="transparent" size="small" icon="close" ariaLabel="Dismiss" (clicked)="dismissed.emit()" />
    }
  `,
  host: { '[class]': 'classes()', '[attr.role]': 'intent() === "error" ? "alert" : "status"' },
  styles: [`
    :host {
      display: inline-flex; align-items: center; gap: var(--spacingHorizontalS);
      min-width: 280px; max-width: 420px; padding: var(--spacingVerticalM) var(--spacingHorizontalM);
      background: var(--colorNeutralBackground1);
      border: var(--strokeWidthThin) solid var(--colorNeutralStroke1);
      border-radius: var(--borderRadiusMedium); box-shadow: var(--shadow16);
      font-family: var(--fontFamilyBase); font-size: var(--fontSizeBase300);
      color: var(--colorNeutralForeground1);
    }
    :host(.fluent-toast-success) fluent-icon { color: var(--colorPaletteGreenForeground1); }
    :host(.fluent-toast-warning) fluent-icon { color: var(--colorPaletteDarkOrangeForeground1); }
    :host(.fluent-toast-error) fluent-icon { color: var(--colorPaletteRedForeground1); }
    :host(.fluent-toast-info) fluent-icon { color: var(--colorBrandForeground1); }
    .fluent-toast-body { flex: 1; }
    .fluent-toast-title { font-weight: var(--fontWeightSemibold); }
  `],
})
export class FluentToastComponent {
  readonly message = input.required<string>();
  readonly title = input<string | undefined>(undefined);
  readonly intent = input<FluentIntent>('info');
  readonly actionLabel = input<string | undefined>(undefined);
  readonly dismissible = input(true);
  readonly dismissed = output<void>();
  readonly action = output<void>();

  readonly classes = computed(() => `fluent-toast fluent-toast-${this.intent()}`);
  readonly iconName = computed(() => ({
    info: 'info', success: 'success', warning: 'warning', error: 'error', none: 'info',
  })[this.intent()]);
}
