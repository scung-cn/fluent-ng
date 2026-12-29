# Architecture

## Workspace layout

```text
projects/
  fluent-ng/              publishable Angular library
    src/public-api.ts     public API surface
    src/lib/components/   standalone UI components
    src/lib/core/         provider, icon registry, shared contracts
    src/lib/tokens/       Fluent 2 CSS custom properties
    ng-package.json       Angular Package Format configuration
  showcase/               interactive documentation application
scripts/
  finalize-package.mjs    copies package docs and augments exports
docs/                     contributor and maintainer documentation
```

The workspace follows the Angular CLI multi-project model. The library never
imports the showcase; the showcase consumes the library through the
`fluent-ng` TypeScript path alias.

## Component model

- Components are standalone and can be imported individually.
- Interactive components use `ChangeDetectionStrategy.OnPush`.
- Signal inputs, computed state, and signal outputs are preferred.
- Form controls wrap a native control where possible and implement
  `ControlValueAccessor`.
- Design decisions are represented by CSS custom properties rather than
  component-local color constants.
- Keyboard behavior and ARIA state are part of the component contract, not a
  later enhancement.

## Public API

`projects/fluent-ng/src/public-api.ts` is the only supported import boundary.
Anything not exported there is internal. Public changes should be additive
unless a major release explicitly permits a breaking change.

Consumers import:

```ts
import {
  FluentButtonComponent,
  FluentFieldComponent,
  FluentInputComponent,
} from 'fluent-ng';
```

Design tokens are distributed separately:

```css
@import 'fluent-ng/styles/fluent-tokens.css';
```

## Build and package

`ng build fluent-ng` produces an Angular Package Format package in
`dist/fluent-ng`. The package includes:

- FESM 2022 JavaScript
- bundled TypeScript declarations
- `styles/fluent-tokens.css`
- README, changelog, license, and notice files
- npm export entries for the library root and token styles

`scripts/finalize-package.mjs` augments the generated package manifest. When
running on GitHub Actions it also adds repository, homepage, and issue-tracker
metadata from `GITHUB_REPOSITORY`.

## Quality gates

The baseline gate is:

```bash
npm run typecheck
npm run build
npm run pack:check
```

Changes to interaction patterns should also include manual browser checks for
keyboard focus, Escape and outside-click behavior, ARIA state, RTL layout, and
reduced motion.
