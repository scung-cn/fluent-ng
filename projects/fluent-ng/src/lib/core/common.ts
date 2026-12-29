export type FluentSize = 'small' | 'medium' | 'large';
export type FluentAppearance =
  | 'primary'
  | 'secondary'
  | 'outline'
  | 'subtle'
  | 'transparent'
  | 'inverted';
export type FluentIntent = 'none' | 'success' | 'warning' | 'error' | 'info';

export interface FluentOption<T = string> {
  label: string;
  value: T;
  disabled?: boolean;
  description?: string;
}

let nextId = 0;

export function fluentId(prefix = 'fluent'): string {
  nextId += 1;
  return `${prefix}-${nextId}`;
}
