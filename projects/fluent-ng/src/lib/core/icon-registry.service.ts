import { Injectable, signal } from '@angular/core';

const BUILTIN_ICONS: Record<string, string> = {
  check: '<path d="M21.5 6.5 9 19 2.5 12.5l1.4-1.4L9 16.2l11.1-11.1z"/>',
  checkmark: '<path d="M21.5 6.5 9 19 2.5 12.5l1.4-1.4L9 16.2l11.1-11.1z"/>',
  chevronDown: '<path d="M5.5 9.5 12 16l6.5-6.5-1.4-1.4L12 13.2 6.9 8.1z"/>',
  chevronRight: '<path d="M9.5 5.5 16 12l-6.5 6.5-1.4-1.4L13.2 12 8.1 6.9z"/>',
  chevronLeft: '<path d="M14.5 5.5 8 12l6.5 6.5 1.4-1.4L10.8 12l5.1-5.1z"/>',
  chevronUp: '<path d="M5.5 14.5 12 8l6.5 6.5-1.4 1.4L12 10.8l-5.1 5.1z"/>',
  arrowRight: '<path d="M12.3 4.3 20 12l-7.7 7.7-1.4-1.4 5.3-5.3H4v-2h13.2l-5.3-5.3z"/>',
  arrowLeft: '<path d="M11.7 4.3 4 12l7.7 7.7 1.4-1.4-5.3-5.3H20v-2H7.8l5.3-5.3z"/>',
  close: '<path d="m6.4 5 5.6 5.6L17.6 5 19 6.4 13.4 12 19 17.6 17.6 19 12 13.4 6.4 19 5 17.6 10.6 12 5 6.4z"/>',
  dismiss: '<path d="m6.4 5 5.6 5.6L17.6 5 19 6.4 13.4 12 19 17.6 17.6 19 12 13.4 6.4 19 5 17.6 10.6 12 5 6.4z"/>',
  add: '<path d="M11 5h2v6h6v2h-6v6h-2v-6H5v-2h6z"/>',
  delete: '<path d="M9 3h6v2h5v2H4V5h5zm-3 5h12l-1 13H7zm3 2v9h2v-9zm4 0v9h2v-9z"/>',
  edit: '<path d="m16.8 3.2 4 4L9 19H5v-4zm-1.4 1.4L7.8 12.2 7 15.6l3.4-.8 7.6-7.6z"/>',
  search: '<path d="M10.5 3a7.5 7.5 0 1 0 4.6 13.4l4.8 4.8 1.4-1.4-4.8-4.8A7.5 7.5 0 0 0 10.5 3m0 2a5.5 5.5 0 1 1 0 11 5.5 5.5 0 0 1 0-11"/>',
  more: '<circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/>',
  settings: '<path d="M19.1 13a7 7 0 0 0 0-2l2-1.6-2-3.4-2.4 1a7 7 0 0 0-1.7-1L14.5 3h-4l-.5 3a7 7 0 0 0-1.7 1l-2.4-1-2 3.4L5.9 11a7 7 0 0 0 0 2l-2 1.6 2 3.4 2.4-1a7 7 0 0 0 1.7 1l.5 3h4l.5-3a7 7 0 0 0 1.7-1l2.4 1 2-3.4zm-7.1 3a4 4 0 1 1 0-8 4 4 0 0 1 0 8"/>',
  info: '<path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20m0 2a8 8 0 1 1 0 16 8 8 0 0 1 0-16m-1 4h2v2h-2zm0 3h2v6h-2z"/>',
  warning: '<path d="M12 3 1.5 21h21zm0 3.5L19.1 19H4.9zm-1 4.5h2v5h-2zm0 6h2v2h-2z"/>',
  error: '<path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20m0 2a8 8 0 1 1 0 16 8 8 0 0 1 0-16m-3.5 3.5L12 11l3.5-3.5 1.4 1.4L13.4 12l3.5 3.5-1.4 1.4L12 13.4l-3.5 3.5-1.4-1.4L10.6 12l-3.5-3.5z"/>',
  success: '<path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20m0 2a8 8 0 1 1 0 16 8 8 0 0 1 0-16m-4.5 7.9 3.2 3.2 6-6 1.4 1.4-7.4 7.4-4.6-4.6z"/>',
  home: '<path d="m12 3 10 8.5V21h-7v-6H9v6H2v-9.5zm0 2.4L4 9.8V19h3v-6h10v6h3V9.8z"/>',
  person: '<circle cx="12" cy="8" r="4"/><path d="M4 21v-2a8 8 0 0 1 16 0v2zm2-2h12a6 6 0 0 0-12 0"/>',
  filter: '<path d="M3 5h18v2l-7 7v5l-4 2v-7L3 7zm3 2 6 5.5V18l2-1v-4.5L18 7z"/>',
  calendar: '<path d="M7 2v2H4v18h16V4h-3V2h-2v2H9V2zm-1 6h12v12H5V9h1zm2 2v2h3v-2zm5 0v2h3v-2zm-5 4v2h3v-2zm5 0v2h3v-2z"/>',
  star: '<path d="m12 2.5 2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5-4.8-4.6 6.6-.9z"/>',
  starFilled: '<path d="m12 2.5 2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5-4.8-4.6 6.6-.9z" fill="currentColor"/>',
  document: '<path d="M6 2h8l5 5v15H6zm2 2v16h10V8h-4V4zm2 6h6v2h-6zm0 4h6v2h-6z"/>',
  globe: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2c3 3 3 17 0 20M12 2c-3 3-3 17 0 20" fill="none" stroke="currentColor" stroke-width="1.4"/>',
};

@Injectable({ providedIn: 'root' })
export class FluentIconRegistry {
  readonly version = signal(1);
  private readonly icons = new Map<string, string>(Object.entries(BUILTIN_ICONS));

  register(name: string, svgContent: string): void {
    this.icons.set(name, svgContent);
    this.version.update((value) => value + 1);
  }

  has(name: string): boolean {
    return this.icons.has(name);
  }

  get(name: string): string {
    return this.icons.get(name) ?? BUILTIN_ICONS['info'] ?? '';
  }
}
