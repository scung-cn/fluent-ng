import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { FluentOption } from '../../core/common';
import { FluentMenuComponent } from '../menu/menu.component';

@Component({
  selector: 'fluent-dropdown',
  standalone: true,
  imports: [FluentMenuComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <fluent-menu
      [items]="items()"
      [label]="label()"
      [triggerIcon]="triggerIcon()"
      [triggerAppearance]="triggerAppearance()"
      [disabled]="disabled()"
      (selected)="selected.emit($event)"
    />
  `,
  host: { class: 'fluent-dropdown' },
})
export class FluentDropdownComponent {
  readonly items = input<FluentOption[]>([]);
  readonly label = input<string | undefined>(undefined);
  readonly triggerIcon = input<string | undefined>(undefined);
  readonly triggerAppearance = input<'secondary' | 'primary' | 'subtle' | 'transparent'>('secondary');
  readonly disabled = input(false);
  readonly selected = output<string>();
}
