import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { FluentOption } from '../../core/common';
import { FluentIconComponent } from '../icon/icon.component';
import { FluentLinkComponent } from '../link/link.component';

@Component({
  selector: 'fluent-breadcrumb',
  standalone: true,
  imports: [FluentIconComponent, FluentLinkComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <nav aria-label="Breadcrumb">
      <ol>
        @for (item of items(); track $index; let last = $last) {
          <li>
            @if (!last) {
              <a fluentLink [href]="item.value || '#'">{{ item.label }}</a>
              <fluent-icon name="chevronRight" [size]="14" class="fluent-breadcrumb-separator" />
            } @else {
              <span aria-current="page">{{ item.label }}</span>
            }
          </li>
        }
      </ol>
    </nav>
  `,
  styles: [`
    :host { display: block; font-family: var(--fontFamilyBase); font-size: var(--fontSizeBase300); }
    ol { display: flex; flex-wrap: wrap; align-items: center; gap: var(--spacingHorizontalXS); list-style: none; margin: 0; padding: 0; }
    li { display: inline-flex; align-items: center; gap: var(--spacingHorizontalXS); }
    li:last-child span { color: var(--colorNeutralForeground1); font-weight: var(--fontWeightSemibold); }
    .fluent-breadcrumb-separator { color: var(--colorNeutralForeground3); }
  `],
})
export class FluentBreadcrumbComponent {
  readonly items = input<FluentOption[]>([]);
}
