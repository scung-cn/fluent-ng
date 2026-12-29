import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { FluentButtonComponent } from '../button/button.component';

@Component({
  selector: 'fluent-tag',
  standalone: true,
  imports: [FluentButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <span class="fluent-tag-label"><ng-content /></span>
    @if (dismissible()) {
      <fluent-button appearance="transparent" size="small" icon="close" [ariaLabel]="'Remove ' + label()" (clicked)="dismissed.emit()" />
    }
  `,
  host: { '[class]': 'classes()' },
  styles: [`
    :host {
      display: inline-flex; align-items: center; gap: 2px; min-height: 24px;
      padding: 0 4px 0 8px; border-radius: var(--borderRadiusMedium);
      background: var(--colorNeutralBackground4); color: var(--colorNeutralForeground1);
      border: var(--strokeWidthThin) solid var(--colorNeutralStroke1);
      font-family: var(--fontFamilyBase); font-size: var(--fontSizeBase200);
    }
    :host(.fluent-tag-brand) { background: var(--colorPaletteBlueBackground1); border-color: var(--colorBrandStroke2); color: var(--colorBrandForeground1); }
    :host(.fluent-tag-outline) { background: transparent; }
    :host(.fluent-tag-selected) { box-shadow: inset 0 0 0 1px var(--colorCompoundBrandStroke); }
    .fluent-tag-label { font-weight: var(--fontWeightSemibold); }
  `],
})
export class FluentTagComponent {
  readonly label = input('');
  readonly appearance = input<'filled' | 'outline' | 'brand'>('filled');
  readonly selected = input(false);
  readonly dismissible = input(false);
  readonly dismissed = output<void>();

  readonly classes = computed(() => [
    'fluent-tag',
    `fluent-tag-${this.appearance()}`,
    this.selected() ? 'fluent-tag-selected' : '',
  ].filter(Boolean).join(' '));
}
