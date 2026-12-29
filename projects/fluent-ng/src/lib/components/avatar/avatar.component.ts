import { ChangeDetectionStrategy, Component, computed, input, linkedSignal } from '@angular/core';

@Component({
  selector: 'fluent-avatar',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (imageUrl() && !imageFailed()) {
      <img [src]="imageUrl()!" [alt]="name() || 'avatar'" (error)="imageFailed.set(true)" />
    } @else {
      <span class="fluent-avatar-initials">{{ displayInitials() }}</span>
    }
    @if (status()) {
      <span class="fluent-avatar-status" [attr.data-status]="status()" aria-hidden="true"></span>
    }
  `,
  host: { '[class]': 'classes()', '[attr.title]': 'name()' },
  styles: [`
    :host {
      --avatar-size: 32px;
      position: relative;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: var(--avatar-size);
      height: var(--avatar-size);
      border-radius: var(--borderRadiusCircular);
      background: var(--colorBrandBackground);
      color: var(--colorNeutralForegroundOnBrand);
      font-weight: var(--fontWeightSemibold);
      font-size: calc(var(--avatar-size) * 0.4);
      overflow: visible;
      flex: none;
    }
    img { width: 100%; height: 100%; border-radius: inherit; object-fit: cover; }
    :host(.fluent-avatar-xsmall) { --avatar-size: 20px; }
    :host(.fluent-avatar-small) { --avatar-size: 24px; }
    :host(.fluent-avatar-medium) { --avatar-size: 32px; }
    :host(.fluent-avatar-large) { --avatar-size: 40px; }
    :host(.fluent-avatar-xlarge) { --avatar-size: 56px; }
    :host(.fluent-avatar-square) { border-radius: var(--borderRadiusMedium); }
    :host(.fluent-avatar-square) img { border-radius: inherit; }
    :host(.fluent-avatar-inactive) { opacity: 0.6; }
    .fluent-avatar-status {
      position: absolute;
      right: -2px;
      bottom: -2px;
      width: calc(var(--avatar-size) * 0.28);
      height: calc(var(--avatar-size) * 0.28);
      min-width: 8px;
      min-height: 8px;
      border-radius: 50%;
      border: 2px solid var(--colorNeutralBackground1);
    }
    .fluent-avatar-status[data-status="available"] { background: var(--colorPaletteGreenBackground3); }
    .fluent-avatar-status[data-status="busy"] { background: var(--colorPaletteRedBackground3); }
    .fluent-avatar-status[data-status="away"] { background: var(--colorPaletteYellowBackground3); }
    .fluent-avatar-status[data-status="offline"] { background: var(--colorNeutralForeground4); }
  `],
})
export class FluentAvatarComponent {
  readonly name = input('');
  readonly imageUrl = input<string | undefined>(undefined);
  readonly imageFailed = linkedSignal<string | undefined, boolean>({
    source: () => this.imageUrl(),
    computation: () => false,
  });
  readonly initials = input<string | undefined>(undefined);
  readonly size = input<'xsmall' | 'small' | 'medium' | 'large' | 'xlarge'>('medium');
  readonly shape = input<'circular' | 'square'>('circular');
  readonly status = input<'available' | 'busy' | 'away' | 'offline' | undefined>(undefined);
  readonly inactive = input(false);

  readonly classes = computed(() => [
    'fluent-avatar',
    `fluent-avatar-${this.size()}`,
    this.shape() === 'square' ? 'fluent-avatar-square' : '',
    this.inactive() ? 'fluent-avatar-inactive' : '',
  ].filter(Boolean).join(' '));
  readonly displayInitials = computed(() => this.initials() || this.initialsFromName(this.name()) || '?');

  private initialsFromName(name: string): string {
    const parts = name.trim().split(/\s+/).filter(Boolean);
    if (!parts.length) return '';
    const first = Array.from(parts[0])[0] ?? '';
    const last = Array.from(parts[parts.length - 1])[0] ?? '';
    return (parts.length === 1 ? first : first + last).toLocaleUpperCase();
  }
}
