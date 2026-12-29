# Fluent NG

[![npm version](https://img.shields.io/npm/v/fluent-ng.svg)](https://www.npmjs.com/package/fluent-ng)
[![License: Apache-2.0](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)

Accessible **Fluent 2 Design System** components for **Angular 22**.

The component catalog follows the Microsoft Fluent 2 React component overview
(<https://fluent2.microsoft.design/components/web/react/>), while the
implementation uses native Angular standalone components, signals, and
`ControlValueAccessor`.

> Fluent NG is an independent community project. It is not affiliated with,
> endorsed by, or sponsored by Microsoft. See [NOTICE](NOTICE).

## Highlights

- 48 standalone Angular components with individual imports.
- Fluent 2 design tokens for light, dark, and high-contrast themes.
- `ngModel` and reactive forms support through `ControlValueAccessor`.
- Keyboard navigation, focus management, and WAI-ARIA semantics.
- RTL-aware styling and reduced-motion support.
- Publishable Angular Package Format build.
- Interactive showcase covering every public component.

## Requirements

- Angular `22.0.0` or newer within the Angular 22 major line.
- Node.js 24+ for library development.
- npm 11+ for library development.

## Install

```bash
npm install fluent-ng
```

Import the design tokens once in your global stylesheet:

```css
@import 'fluent-ng/styles/fluent-tokens.css';
```

Use the provider directive to select a theme and writing direction:

```html
<div fluentProvider theme="dark" dir="rtl">
  ...
</div>
```

Supported themes: `light`, `dark`, and `high-contrast`.

## Local development

```bash
npm ci
npm start
```

Open <http://localhost:4200/>. The showcase contains an interactive demo for
every component, a component search box, and light / dark / high-contrast theme
switching.

Build the library and showcase:

```bash
npm run build
```

Outputs:

- `dist/fluent-ng` — publishable Angular Package Format package.
- `dist/showcase/browser` — static showcase application.

Validate the source and npm package:

```bash
npm run verify
npm run pack:check
```

## Usage

```ts
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  FluentButtonComponent,
  FluentCheckboxComponent,
  FluentFieldComponent,
  FluentInputComponent,
  FluentProviderDirective,
} from 'fluent-ng';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [
    FormsModule,
    FluentProviderDirective,
    FluentFieldComponent,
    FluentInputComponent,
    FluentCheckboxComponent,
    FluentButtonComponent,
  ],
  template: `
    <div fluentProvider [theme]="'light'">
      <fluent-field label="Project name" [required]="true">
        <fluent-input [(ngModel)]="name" placeholder="Enter a name" />
      </fluent-field>

      <fluent-checkbox label="Enable notifications" [(ngModel)]="notify" />

      <fluent-button appearance="primary" label="Save" (clicked)="save()" />
    </div>
  `,
})
export class ExampleComponent {
  name = '';
  notify = false;

  save(): void {
    // handle save
  }
}
```

### Themes and direction

`fluentProvider` accepts `theme` and `dir`:

```html
<div fluentProvider theme="dark" dir="rtl">
  ...
</div>
```

Supported themes: `light`, `dark`, `high-contrast`.

### Forms

The following components implement `ControlValueAccessor`, so they work with
both `ngModel` and reactive forms:

`Checkbox`, `Switch`, `Radio group`, `Input`, `Textarea`, `Select`,
`Combobox`, `Searchbox`, `Spin button`, `Slider`, and `Rating`.

```ts
readonly form = new FormGroup({
  name: new FormControl('Fluent NG'),
  region: new FormControl('east'),
  enabled: new FormControl(true),
});
```

### Input

`fluent-input` follows the Fluent 2 Input anatomy: 32px medium height (24px
small / 40px large), 4px radius, a neutral outline with a stronger bottom
edge, and a brand underline that animates in on focus. Error, disabled, and
readonly states use the Fluent semantic tokens.

```html
<fluent-field label="Search" for="search" hint="Keywords or file names">
  <fluent-input inputId="search" [(ngModel)]="query" prefixIcon="search" />
</fluent-field>
```

| Input | Type | Description |
| --- | --- | --- |
| `appearance` | `'outline' \| 'underline' \| 'filled-darker' \| 'filled-lighter'` | Visual treatment, default `outline` |
| `size` | `'small' \| 'medium' \| 'large'` | Control height of 24 / 32 / 40px |
| `prefixIcon` / `suffixIcon` | `string` | Fluent icon names rendered in the content slots |
| `inputId` | `string` | Id placed on the inner `<input>`; pair with `fluent-field`'s `for` |
| `invalid` | `boolean` | Error state with a red underline |
| `required` / `readonly` / `disabled` | `boolean` | Native form states |

Use placeholder text only as a supplementary format hint (no trailing period),
never as a replacement for a visible label. Use `fluent-textarea` for
multi-line input.

### Form appearance and states

`fluent-input`, `fluent-textarea`, `fluent-select`, `fluent-combobox`,
`fluent-searchbox`, and `fluent-spin-button` share the Fluent 2 outline
anatomy and accept the same appearance and size values:

| Input | Type | Description |
| --- | --- | --- |
| `appearance` | `'outline' \| 'underline' \| 'filled-darker' \| 'filled-lighter'` | Visual treatment, default `outline` |
| `size` | `'small' \| 'medium' \| 'large'` | Control height of 24 / 32 / 40px |
| `inputId` | `string` | Id placed on the native control; pair with `fluent-field`'s `for` |
| `name` | `string` | Native form field name |
| `invalid` | `boolean` | Error state with the Fluent red underline |

`fluent-field` connects its label to the first projected form control even
when `for` is omitted. Hint and validation message ids are appended to the
control's `aria-describedby` without overwriting consumer-provided values.
Error messages use `role="alert"`; other validation states use `role="status"`.

### Focus and keyboard behavior

- `fluent-menu` moves focus to its first enabled item, supports Home / End /
  arrow keys, closes on Escape, and returns focus to the trigger.
- `fluent-drawer` traps Tab focus while open, closes on Escape or backdrop
  click, and restores focus to the previously active element.
- `fluent-popover` supports Escape and outside-click dismissal, exposes
  `aria-expanded` / `aria-controls`, and restores trigger focus on Escape.
- `fluent-tablist`, `fluent-tree`, and `fluent-rating` use roving tabindex and
  orientation-aware arrow-key navigation.
- `fluent-tooltip` associates its tooltip id with focusable projected content
  through `aria-describedby`.

### Icons

`fluent-icon` ships with a built-in Fluent-style SVG set. Register additional
icons through `FluentIconRegistry`:

```ts
import { inject } from '@angular/core';
import { FluentIconRegistry } from 'fluent-ng';

const icons = inject(FluentIconRegistry);
icons.register('custom', '<path d="..." />');
```

## Components

All 48 components are standalone and can be imported individually.

| Category | Components |
| --- | --- |
| Basics | Accordion, Avatar, Avatar group, Badge, Breadcrumb, Button, Card, Carousel, Divider, Icon, Image, Info label, Label, Link, Text |
| Forms | Checkbox, Combobox, Field, Input, Rating, Radio group, Searchbox, Select, Slider, Spin button, Switch, Tag picker, Textarea |
| Navigation | Dropdown, Menu, Nav, Tablist, Tree |
| Feedback | Dialog, Drawer, Message bar, Popover, Progress bar, Skeleton, Spinner, Toast, Tooltip |
| Layout & collections | List, Persona, Tag, Toolbar |

`fluent-dropdown` is a thin wrapper over `fluent-menu` that mirrors the React
`Dropdown` entry in the official catalog. `Fluent provider` is implemented as
the `fluentProvider` directive.

## Design foundations

- **Tokens**: `projects/fluent-ng/src/lib/tokens/fluent-tokens.css` provides
  Fluent 2 colors, typography, spacing, radii, shadows, focus rings, and motion
  tokens for light, dark, and high-contrast themes.
- **Brand**: `#0f6cbd` in light theme, Segoe UI, 4px medium radius, Fluent
  elevation shadows.
- **Accessibility**: semantic roles and ARIA attributes, visible focus rings,
  keyboard interaction for Menu, Drawer, Popover, Combobox, Dialog, Tablist,
  Tree, Rating, Checkbox, Switch, and Radio group; focus restoration, roving
  tabindex, automatic field descriptions, and reduced-motion support.
- **Motion**: short, purposeful transitions using Fluent easing curves;
  animations are disabled under `prefers-reduced-motion`.

## Project layout

```text
projects/
  fluent-ng/              publishable Angular library
    src/lib/core/         provider, icon registry, shared contracts
    src/lib/components/   standalone Fluent components
    src/lib/tokens/       Fluent 2 CSS custom properties
  showcase/               interactive documentation application
scripts/                  package finalization and release scripts
docs/                     architecture, component, and release guides
.github/                  CI, release, Pages, and contribution templates
```

## Community

- Read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request.
- Follow the [Code of Conduct](CODE_OF_CONDUCT.md).
- Report vulnerabilities privately according to [SECURITY.md](SECURITY.md).
- Ask usage questions through [SUPPORT.md](SUPPORT.md).
- Review planned work in [ROADMAP.md](docs/ROADMAP.md).

## Maintainer documentation

- [Architecture](docs/ARCHITECTURE.md)
- [Component guide](docs/COMPONENT_GUIDE.md)
- [Release process](docs/RELEASING.md)
- [Changelog](CHANGELOG.md)

## Releasing

Releases are automated. Merging a pull request into `main` runs
semantic-release, which analyzes the Conventional Commit message, bumps the
version, updates `CHANGELOG.md`, builds the library, publishes `fluent-ng` to
npm with provenance, pushes the `vX.Y.Z` tag, and creates the GitHub release.

- `fix:` and `perf:` publish a patch release.
- `feat:` publishes a minor release.
- `feat!:` or a `BREAKING CHANGE:` footer publishes a major release.
- `docs:`, `chore:`, `ci:`, `test:`, `build:`, `refactor:`, and `style:` do not
  publish on their own.

Pull requests are squash-merged, so the pull request title is the commit message
that drives the version. Do not edit the version fields or `CHANGELOG.md` by
hand. See [docs/RELEASING.md](docs/RELEASING.md) for the one-time npm and GitHub
setup, including trusted publishing and the `v0.1.0` bootstrap.

## Compatibility

| Fluent NG | Angular | Status |
| --- | --- | --- |
| `0.x` | `22.x` | Pre-1.0, API may evolve |

## License

Apache-2.0. See [LICENSE](LICENSE). Microsoft, Fluent, and Fluent 2 are
trademarks of Microsoft Corporation. See [NOTICE](NOTICE).
