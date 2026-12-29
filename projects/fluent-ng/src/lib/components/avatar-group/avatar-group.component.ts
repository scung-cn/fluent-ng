import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { FluentAvatarComponent } from '../avatar/avatar.component';

@Component({
  selector: 'fluent-avatar-group',
  standalone: true,
  imports: [FluentAvatarComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @for (person of visiblePeople(); track $index) {
      <fluent-avatar
        [name]="person.name"
        [imageUrl]="person.imageUrl"
        [initials]="person.initials"
        [size]="size()"
        [status]="person.status"
      />
    }
    @if (overflowCount() > 0) {
      <fluent-avatar
        [size]="size()"
        [initials]="'+' + overflowCount()"
        class="fluent-avatar-overflow"
      />
    }
  `,
  styles: [`
    :host { display: inline-flex; align-items: center; }
    :host ::ng-deep fluent-avatar + fluent-avatar { margin-left: -8px; }
    :host ::ng-deep fluent-avatar { box-shadow: 0 0 0 2px var(--colorNeutralBackground1); border-radius: 10000px; }
    :host ::ng-deep .fluent-avatar-overflow { background: var(--colorNeutralBackground4); color: var(--colorNeutralForeground2); }
  `],
})
export class FluentAvatarGroupComponent {
  readonly people = input<Array<{
    name: string;
    imageUrl?: string;
    initials?: string;
    status?: 'available' | 'busy' | 'away' | 'offline';
  }>>([]);
  readonly size = input<'xsmall' | 'small' | 'medium' | 'large' | 'xlarge'>('medium');
  readonly max = input<number | undefined>(undefined);

  readonly visiblePeople = computed(() => {
    const limit = this.max();
    if (limit === undefined) return this.people();
    return this.people().slice(0, Math.max(0, Math.floor(limit)));
  });
  readonly overflowCount = computed(() => this.people().length - this.visiblePeople().length);
}
