import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { FluentIntent } from '../../core/common';
import { FluentButtonComponent } from '../button/button.component';
import { FluentIconComponent } from '../icon/icon.component';

@Component({
  selector: 'fluent-message-bar',
  standalone: true,
  imports: [FluentButtonComponent, FluentIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <fluent-icon [name]="iconName()" [size]="20" class="fluent-message-bar-icon" />
    <div class="fluent-message-bar-content">
      @if (title()) { <div class="fluent-message-bar-title">{{ title() }}</div> }
      <div class="fluent-message-bar-body"><ng-content /></div>
    </div>
    @if (dismissible()) {
      <fluent-button appearance="transparent" size="small" icon="close" ariaLabel="Dismiss" (clicked)="dismissed.emit()" />
    }
  `,
  host: { '[class]': 'classes()', '[attr.role]': 'intent() === "error" ? "alert" : "status"' },
  styles: [`
    :host {
      display: flex; align-items: flex-start; gap: var(--spacingHorizontalS);
      padding: var(--spacingVerticalM) var(--spacingHorizontalM);
      border-radius: var(--borderRadiusMedium);
      font-family: var(--fontFamilyBase); font-size: var(--fontSizeBase300);
      color: var(--colorNeutralForeground1);
      background: var(--colorNeutralBackground2);
      border: var(--strokeWidthThin) solid var(--colorNeutralStroke1);
    }
    :host(.fluent-message-bar-info) { background: var(--colorPaletteBlueBackground1); border-color: var(--colorBrandStroke2); }
    :host(.fluent-message-bar-success) { background: var(--colorPaletteGreenBackground1); border-color: var(--colorPaletteGreenForeground1); }
    :host(.fluent-message-bar-warning) { background: var(--colorPaletteYellowBackground1); border-color: var(--colorPaletteYellowForeground1); }
    :host(.fluent-message-bar-error) { background: var(--colorPaletteRedBackground1); border-color: var(--colorPaletteRedBorder1); }
    .fluent-message-bar-icon { margin-top: 1px; }
    :host(.fluent-message-bar-info) .fluent-message-bar-icon { color: var(--colorBrandForeground1); }
    :host(.fluent-message-bar-success) .fluent-message-bar-icon { color: var(--colorPaletteGreenForeground1); }
    :host(.fluent-message-bar-warning) .fluent-message-bar-icon { color: var(--colorPaletteDarkOrangeForeground1); }
    :host(.fluent-message-bar-error) .fluent-message-bar-icon { color: var(--colorPaletteRedForeground1); }
    .fluent-message-bar-content { flex: 1; min-width: 0; }
    .fluent-message-bar-title { font-weight: var(--fontWeightSemibold); margin-bottom: 2px; }
    .fluent-message-bar-body { color: var(--colorNeutralForeground2); }
  `],
})
export class FluentMessageBarComponent {
  readonly intent = input<FluentIntent>('info');
  readonly title = input<string | undefined>(undefined);
  readonly dismissible = input(false);
  readonly dismissed = output<void>();

  readonly classes = computed(() => `fluent-message-bar fluent-message-bar-${this.intent()}`);
  readonly iconName = computed(() => ({
    info: 'info', success: 'success', warning: 'warning', error: 'error', none: 'info',
  })[this.intent()]);
}
