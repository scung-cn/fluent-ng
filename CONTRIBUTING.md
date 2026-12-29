# Contributing to Fluent NG

Thank you for improving Fluent NG. This project welcomes bug reports, design
corrections, accessibility audits, documentation updates, and component
implementations.

## Development setup

Requirements:

- Node.js 24 or newer
- npm 11 or newer

```bash
npm ci
npm start
```

The showcase runs at <http://localhost:4200/>.

Run the required checks before opening a pull request:

```bash
npm run verify
npm run pack:check
```

## Ways to contribute

- Report reproducible bugs with the issue template.
- Propose new components or API changes before implementation.
- Improve keyboard interaction, screen-reader output, and focus management.
- Add or correct showcase examples, documentation, and design-token coverage.
- Review pull requests and reproduce reported issues.

## Pull requests

1. Fork the repository and create a focused branch:
   `feat/tree-navigation`, `fix/menu-focus`, or `docs/contributing`.
2. Keep each pull request limited to one concern.
3. Follow Conventional Commit style: `feat:`, `fix:`, `docs:`, `refactor:`,
   `test:`, `build:`, or `chore:`. Pull requests are squash-merged, so the pull
   request title becomes the commit on `main` and decides the release version:
   `fix:`/`perf:` bump the patch, `feat:` bumps the minor, and `feat!:` or a
   `BREAKING CHANGE:` footer bumps the major. Other types do not publish.
4. Update the showcase and documentation when public behavior changes.
5. Run `npm run verify` and `npm run pack:check`.
6. Include keyboard and screen-reader verification notes for interactive work.

Do not edit the `version` fields or `CHANGELOG.md`; both are updated by the
automated release. The pull request template includes the complete review
checklist.

## Component conventions

- Use standalone Angular components and `ChangeDetectionStrategy.OnPush`.
- Prefer signal inputs, computed state, and signal outputs.
- Keep native form controls inside custom form components.
- Implement `ControlValueAccessor` for form controls.
- Support `ngModel` and Angular reactive forms.
- Use Fluent CSS custom properties; do not hard-code palette values.
- Expose semantic roles, labels, states, and relationships through ARIA.
- Support keyboard operation, visible focus, RTL, and reduced motion.
- Export every public component and public type from `src/public-api.ts`.
- Document new inputs, outputs, and accessibility behavior in `README.md`.

See [docs/COMPONENT_GUIDE.md](docs/COMPONENT_GUIDE.md) for implementation and
review guidance.

## Reporting security issues

Do not disclose vulnerabilities in public issues. Follow
[SECURITY.md](SECURITY.md).

## Community standards

Participation is governed by [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

## License

By submitting a contribution, you agree that it may be distributed under the
project's [Apache License 2.0](LICENSE).
