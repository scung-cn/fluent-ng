import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { FluentOption } from '../../core/common';
import { FluentIconComponent } from '../icon/icon.component';

@Component({
  selector: 'fluent-nav',
  standalone: true,
  imports: [FluentIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <nav [attr.aria-label]="label()">
      @if (header()) { <div class="fluent-nav-header">{{ header() }}</div> }
      @for (item of items(); track item.value) {
        <button
          type="button"
          class="fluent-nav-item"
          [class.fluent-nav-item-selected]="selected() === item.value"
          [attr.aria-current]="selected() === item.value ? 'page' : null"
          [disabled]="item.disabled"
          (click)="selectedChange.emit(item.value)"
        >
          @if (item.description) {
            <fluent-icon [name]="item.description" [size]="20" />
          }
          <span>{{ item.label }}</span>
        </button>
      }
    </nav>
  `,
  host: { '[class]': 'classes()' },
  styles: [`
    :host { display: block; font-family: var(--fontFamilyBase); color: var(--colorNeutralForeground1); }
    .fluent-nav-header { padding: 8px 12px; font-size: var(--fontSizeBase500); font-weight: var(--fontWeightSemibold); }
    .fluent-nav-item {
      display: flex; align-items: center; gap: var(--spacingHorizontalS);
      width: 100%; min-height: 40px; padding: 0 12px;
      border: 0; border-radius: var(--borderRadiusMedium);
      background: transparent; color: var(--colorNeutralForeground2);
      font-family: inherit; font-size: var(--fontSizeBase300); text-align: start; cursor: pointer;
    }
    .fluent-nav-item:hover { background: var(--colorSubtleBackgroundHover); color: var(--colorNeutralForeground1); }
    .fluent-nav-item-selected {
      background: var(--colorNeutralBackground1Selected); color: var(--colorNeutralForeground1); font-weight: var(--fontWeightSemibold);
      box-shadow: inset 2px 0 0 var(--colorCompoundBrandStroke);
    }
    .fluent-nav-item:disabled { color: var(--colorNeutralForegroundDisabled); cursor: not-allowed; }
    :host(.fluent-nav-horizontal) nav { display: flex; gap: 4px; }
    :host(.fluent-nav-horizontal) .fluent-nav-item { width: auto; }
    :host(.fluent-nav-horizontal) .fluent-nav-item-selected { box-shadow: inset 0 -2px 0 var(--colorCompoundBrandStroke); }
  `],
})
export class FluentNavComponent {
  readonly items = input<FluentOption[]>([]);
  readonly selected = input('');
  readonly label = input('Navigation');
  readonly header = input<string | undefined>(undefined);
  readonly orientation = input<'vertical' | 'horizontal'>('vertical');
  readonly selectedChange = output<string>();

  readonly classes = computed(() => `fluent-nav fluent-nav-${this.orientation()}`);
}
