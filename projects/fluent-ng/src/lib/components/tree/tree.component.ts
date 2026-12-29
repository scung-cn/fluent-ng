import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  computed,
  inject,
  input,
  linkedSignal,
  output,
  signal,
} from '@angular/core';
import { FluentIconComponent } from '../icon/icon.component';

export interface FluentTreeNode {
  id: string;
  label: string;
  children?: FluentTreeNode[];
  disabled?: boolean;
  icon?: string;
}

interface FluentTreeRow {
  node: FluentTreeNode;
  level: number;
  parentId: string | null;
}

@Component({
  selector: 'fluent-tree',
  standalone: true,
  imports: [FluentIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ul class="fluent-tree-nodes" role="tree" [attr.aria-label]="ariaLabel() || 'Tree'">
      @for (row of visibleRows(); track row.node.id) {
        <li
          role="treeitem"
          class="fluent-tree-row"
          [class.fluent-tree-row-selected]="currentSelected() === row.node.id"
          [class.fluent-tree-row-disabled]="row.node.disabled"
          [attr.data-tree-id]="row.node.id"
          [attr.aria-level]="row.level + 1"
          [attr.aria-expanded]="row.node.children?.length ? isExpanded(row.node.id) : null"
          [attr.aria-selected]="currentSelected() === row.node.id"
          [attr.aria-disabled]="row.node.disabled || null"
          [attr.tabindex]="activeId() === row.node.id ? 0 : -1"
          [style.padding-inline-start]="row.level * 16 + 8 + 'px'"
          (click)="select(row.node)"
          (focus)="focusedId.set(row.node.id)"
          (keydown)="onKeydown($event, row)"
        >
          @if (row.node.children?.length) {
            <span class="fluent-tree-toggle" aria-hidden="true" (click)="toggleWithStop($event, row.node)">
              <fluent-icon [name]="isExpanded(row.node.id) ? 'chevronDown' : 'chevronRight'" [size]="14" />
            </span>
          } @else {
            <span class="fluent-tree-toggle-spacer" aria-hidden="true"></span>
          }
          @if (row.node.icon) { <fluent-icon [name]="row.node.icon" [size]="16" /> }
          <span class="fluent-tree-label">{{ row.node.label }}</span>
        </li>
      }
    </ul>
  `,
  styles: [`
    :host { display: block; font-family: var(--fontFamilyBase); font-size: var(--fontSizeBase300); color: var(--colorNeutralForeground1); }
    ul { list-style: none; margin: 0; padding: 0; }
    .fluent-tree-row { display: flex; align-items: center; gap: 2px; min-height: 32px; border-radius: var(--borderRadiusMedium); padding-inline-end: 8px; cursor: pointer; }
    .fluent-tree-row:hover { background: var(--colorSubtleBackgroundHover); }
    .fluent-tree-row-selected { background: var(--colorNeutralBackground1Selected); box-shadow: inset 2px 0 0 var(--colorCompoundBrandStroke); }
    .fluent-tree-row:focus-visible { outline: var(--strokeWidthThick) solid var(--colorStrokeFocus2); outline-offset: -2px; }
    .fluent-tree-row-disabled { color: var(--colorNeutralForegroundDisabled); cursor: not-allowed; }
    .fluent-tree-row-disabled:hover { background: transparent; }
    .fluent-tree-toggle { display: inline-flex; align-items: center; justify-content: center; width: 18px; padding: 2px; cursor: pointer; color: var(--colorNeutralForeground3); font-size: 0; }
    .fluent-tree-toggle-spacer { width: 18px; display: inline-block; }
    .fluent-tree-label { flex: 1; padding: 4px; color: inherit; }
  `],
})
export class FluentTreeComponent {
  private readonly host = inject(ElementRef<HTMLElement>);

  readonly nodes = input<FluentTreeNode[]>([]);
  readonly selected = input('');
  readonly defaultExpanded = input<string[]>([]);
  readonly ariaLabel = input<string | undefined>(undefined);
  readonly selectedChange = output<string>();

  private readonly expanded = signal<ReadonlySet<string>>(new Set());
  private readonly focusedId = signal('');
  readonly currentSelected = linkedSignal(() => this.selected());
  readonly classes = computed(() => 'fluent-tree');

  readonly visibleRows = computed(() => {
    const rows: FluentTreeRow[] = [];
    const append = (nodes: FluentTreeNode[], level: number, parentId: string | null): void => {
      for (const node of nodes) {
        rows.push({ node, level, parentId });
        if (node.children?.length && this.expanded().has(node.id)) {
          append(node.children, level + 1, node.id);
        }
      }
    };
    append(this.nodes(), 0, null);
    return rows;
  });

  readonly activeId = computed(() => {
    const rows = this.visibleRows().filter((row) => !row.node.disabled);
    const focused = this.focusedId();
    if (rows.some((row) => row.node.id === focused)) return focused;
    const selected = this.currentSelected();
    if (rows.some((row) => row.node.id === selected)) return selected;
    return rows[0]?.node.id ?? '';
  });

  constructor() {
    queueMicrotask(() => this.expanded.set(new Set(this.defaultExpanded())));
  }

  isExpanded(id: string): boolean {
    return this.expanded().has(id);
  }

  toggle(id: string): void {
    const next = new Set(this.expanded());
    if (next.has(id)) next.delete(id);
    else next.add(id);
    this.expanded.set(next);
  }

  toggleWithStop(event: Event, node: FluentTreeNode): void {
    event.stopPropagation();
    if (!node.disabled) this.toggle(node.id);
  }

  select(node: FluentTreeNode): void {
    if (node.disabled) return;
    this.currentSelected.set(node.id);
    this.selectedChange.emit(node.id);
  }

  onKeydown(event: KeyboardEvent, row: FluentTreeRow): void {
    if (row.node.disabled) return;
    const rows = this.visibleRows().filter((item) => !item.node.disabled);
    const currentIndex = rows.findIndex((item) => item.node.id === row.node.id);
    if (currentIndex < 0) return;

    let targetId: string | null = null;
    let handled = true;
    if (event.key === 'ArrowDown') targetId = rows[Math.min(rows.length - 1, currentIndex + 1)]?.node.id ?? null;
    else if (event.key === 'ArrowUp') targetId = rows[Math.max(0, currentIndex - 1)]?.node.id ?? null;
    else if (event.key === 'Home') targetId = rows[0]?.node.id ?? null;
    else if (event.key === 'End') targetId = rows[rows.length - 1]?.node.id ?? null;
    else if (event.key === 'ArrowRight') {
      if (row.node.children?.length) {
        if (!this.isExpanded(row.node.id)) this.toggle(row.node.id);
        else targetId = rows[currentIndex + 1]?.node.id ?? null;
      }
    } else if (event.key === 'ArrowLeft') {
      if (row.node.children?.length && this.isExpanded(row.node.id)) this.toggle(row.node.id);
      else if (row.parentId) targetId = row.parentId;
    } else if (event.key === 'Enter' || event.key === ' ') {
      this.select(row.node);
    } else {
      handled = false;
    }

    if (!handled) return;
    event.preventDefault();
    if (targetId) {
      this.focusedId.set(targetId);
      queueMicrotask(() => this.focusNode(targetId));
    }
  }

  private focusNode(id: string): void {
    const items = Array.from(this.host.nativeElement.querySelectorAll('[role="treeitem"]') as NodeListOf<HTMLElement>);
    items.find((item) => item.dataset['treeId'] === id)?.focus();
  }
}
