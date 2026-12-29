## Summary

Describe the problem and the solution. Link related issues.

> Merging publishes automatically. The pull request title becomes the squash
> commit and decides the release: `fix:`/`perf:` → patch, `feat:` → minor,
> `feat!:` or `BREAKING CHANGE:` → major, other types → no release.

## Change type

- [ ] Bug fix
- [ ] New component or API
- [ ] Accessibility improvement
- [ ] Documentation or showcase
- [ ] Build, CI, or maintenance

## Checklist

- [ ] The change is focused on one concern.
- [ ] Public APIs and behavioral changes are documented.
- [ ] The showcase demonstrates the new behavior where applicable.
- [ ] Keyboard, focus, and ARIA behavior were verified for interactive changes.
- [ ] Light, dark, high-contrast, RTL, and reduced-motion behavior were considered.
- [ ] `npm run verify` passes.
- [ ] `npm run pack:check` passes.
- [ ] The pull request title follows Conventional Commits and states the
      intended release impact.
- [ ] No secrets, credentials, generated output, or unrelated files are included.

## Verification

List commands and browser/screen-reader checks performed.
