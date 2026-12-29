# Component Guide

## Before implementation

1. Check the public Fluent 2 guidance for anatomy, states, and interaction.
2. Search existing components and shared primitives for reusable behavior.
3. Define the public API and accessibility contract in an issue.
4. Confirm the component does not duplicate an existing Angular pattern.

## Implementation conventions

- Use an Angular standalone component with a `fluent-` selector.
- Use `ChangeDetectionStrategy.OnPush`.
- Prefer signal inputs, `computed`, and `output()`.
- Add `ControlValueAccessor` for form controls.
- Keep generated ids stable by using `fluentId()`.
- Use CSS custom properties from `fluent-tokens.css`.
- Provide styles for light, dark, high-contrast, and RTL contexts.
- Honor `prefers-reduced-motion`.
- Export the component and public types from `src/public-api.ts`.

## Accessibility checklist

- Native element or correct ARIA role.
- Accessible name from a label, `aria-label`, or `aria-labelledby`.
- Correct state attributes such as `aria-expanded`, `aria-selected`,
  `aria-checked`, `aria-disabled`, and `aria-invalid`.
- Logical DOM order and focus order.
- Visible `:focus-visible` treatment.
- Complete keyboard contract, including Escape where applicable.
- Focus restoration after overlays close.
- No keyboard trap outside intentional modal behavior.
- Descriptions and errors connected with `aria-describedby`.
- Status and error messages exposed through an appropriate live region.
- Do not communicate meaning through color alone.

## Showcase and documentation

Every public component should have:

- A showcase navigation entry.
- At least one primary example and one state/edge-case example.
- Design guidance that explains when to use and when not to use it.
- API documentation for non-obvious inputs and outputs.
- Accessibility notes for keyboard and screen-reader behavior.

## Review checklist

- Does the API follow existing naming and type patterns?
- Are disabled, readonly, invalid, and required states complete?
- Does the control work with `ngModel` and reactive forms?
- Are overlays positioned correctly in RTL and constrained viewports?
- Is focus restored to a sensible element after closing?
- Are icons decorative or labeled correctly?
- Do text and controls meet Fluent contrast guidance?
- Is the showcase sufficient to reproduce the change?
