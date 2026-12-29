import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { FluentPopoverComponent } from '../popover/popover.component';

@Component({
  selector: 'fluent-info-label',
  standalone: true,
  imports: [FluentPopoverComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <span class="fluent-info-label-text">{{ label() }}</span>
    <fluent-popover [header]="label()" [ariaLabel]="label()">
      <ng-content />
    </fluent-popover>
  `,
  host: { class: 'fluent-info-label' },
  styles: [`
    :host { display: inline-flex; align-items: center; gap: var(--spacingHorizontalXS); font-family: var(--fontFamilyBase); font-size: var(--fontSizeBase300); color: var(--colorNeutralForeground2); }
    .fluent-info-label-text { border-bottom: var(--strokeWidthThin) dashed var(--colorNeutralStrokeAccessible); }
  `],
})
export class FluentInfoLabelComponent {
  readonly label = input.required<string>();
}
