import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { FluentAvatarComponent } from '../avatar/avatar.component';
import { FluentTextComponent } from '../text/text.component';

@Component({
  selector: 'fluent-persona',
  standalone: true,
  imports: [FluentAvatarComponent, FluentTextComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <fluent-avatar
      [name]="name()"
      [imageUrl]="imageUrl()"
      [initials]="initials()"
      [status]="status()"
      [size]="avatarSize()"
    />
    <div class="fluent-persona-text">
      <fluent-text size="body" weight="semibold" [truncate]="true">{{ name() }}</fluent-text>
      @if (secondaryText()) {
        <fluent-text size="caption" tone="secondary" [truncate]="true">{{ secondaryText() }}</fluent-text>
      }
      @if (tertiaryText()) {
        <fluent-text size="caption" tone="tertiary" [truncate]="true">{{ tertiaryText() }}</fluent-text>
      }
    </div>
  `,
  host: { '[class]': 'classes()' },
  styles: [`
    :host { display: inline-flex; align-items: center; gap: var(--spacingHorizontalS); min-width: 0; font-family: var(--fontFamilyBase); }
    :host(.fluent-persona-small) { max-width: 160px; }
    :host(.fluent-persona-medium) { max-width: 220px; }
    :host(.fluent-persona-large) { max-width: 280px; }
    .fluent-persona-text { display: flex; flex-direction: column; min-width: 0; }
  `],
})
export class FluentPersonaComponent {
  readonly name = input.required<string>();
  readonly imageUrl = input<string | undefined>(undefined);
  readonly initials = input<string | undefined>(undefined);
  readonly secondaryText = input<string | undefined>(undefined);
  readonly tertiaryText = input<string | undefined>(undefined);
  readonly status = input<'available' | 'busy' | 'away' | 'offline' | undefined>(undefined);
  readonly size = input<'small' | 'medium' | 'large'>('medium');

  readonly avatarSize = computed(() => this.size() === 'small' ? 'small' : this.size() === 'large' ? 'large' : 'medium');
  readonly classes = computed(() => `fluent-persona fluent-persona-${this.size()}`);
}
