# Releasing

Fluent NG is published to npm automatically. Merging a pull request into `main`
runs [semantic-release](https://semantic-release.gitbook.io/semantic-release/),
which derives the next version from Conventional Commit messages, updates the
changelog, builds the Angular Package Format output, publishes to npm with
provenance, and creates the matching Git tag and GitHub release.

No maintainer runs `npm version`, creates tags, or publishes by hand.

## Release pipeline

`.github/workflows/release.yml` runs on every push to `main`:

1. `@semantic-release/commit-analyzer` reads the commits since the last `v*` tag
   and picks `patch`, `minor`, or `major`.
2. `@semantic-release/release-notes-generator` builds the release notes.
3. `@semantic-release/changelog` prepends a new section to `CHANGELOG.md`.
4. `scripts/set-release-version.mjs` writes the new version into `package.json`,
   `projects/fluent-ng/package.json`, and `package-lock.json`, then
   `npm run build:lib` produces `dist/fluent-ng` with the changelog, license,
   notice, README, and token stylesheet included.
5. `@semantic-release/npm` publishes `dist/fluent-ng` to npm with provenance.
6. `@semantic-release/git` commits the changelog and version bumps back to
   `main` with `[skip ci]`, so the release commit does not retrigger CI.
7. `@semantic-release/github` pushes the `vX.Y.Z` tag and creates the GitHub
   release.

The version in `main`, the Git tag, the GitHub release, and the npm package are
always the same value.

## Commit messages drive versions

Pull requests are squash-merged, so **the pull request title must be a valid
Conventional Commit** because it becomes the commit message on `main`.

| Pull request title | Release |
| --- | --- |
| `fix: correct TextField focus ring` | patch |
| `perf: reduce Menu render work` | patch |
| `feat: add Toolbar component` | minor |
| `feat!: rename Dialog inputs` | major |
| `fix!: drop deprecated icon API` | major |
| `docs:`, `chore:`, `ci:`, `test:`, `build:`, `refactor:`, `style:` | none |

A `BREAKING CHANGE:` footer in the squash commit body also triggers a major
release. Commits without any release-worthy type are skipped and no empty
version is published.

Because releases are automatic, do not edit `CHANGELOG.md` or the `version`
fields by hand.

## One-time repository setup

### GitHub repository

- Push the project to GitHub and make `main` the default branch.
- Settings → Actions → General → Workflow permissions: **Read and write
  permissions**, so the release job can push the changelog commit and tag.
- If `main` uses branch protection or rulesets, add a bypass for the release
  workflow (GitHub Actions / `github-actions[bot]`). Otherwise the publish step
  succeeds while the changelog commit and tag push are rejected.
- Settings → Environments → create an environment named `npm`. Leave **Required
  reviewers** empty for fully unattended releases; add reviewers if you want a
  manual gate before every publish.

### npm authentication

Option A — trusted publishing (recommended, no long-lived secret):

1. Publish the package once, or reserve the name `fluent-ng` on npm.
2. On npmjs.com: package → Settings → Trusted Publisher → GitHub Actions.
3. Set the organization/user, repository, workflow filename `release.yml`, and
   environment `npm`.
4. Skip the `NPM_TOKEN` secret. The workflow already requests `id-token: write`
   and `@semantic-release/npm` exchanges the OIDC token with the registry.

Option B — access token:

1. Create an npm **Automation** token (or a granular token with read/write
   access to `fluent-ng` and 2FA bypass).
2. Store it as the `NPM_TOKEN` secret on the `npm` environment.

`NPM_CONFIG_PROVENANCE=true` and `publishConfig.provenance` are already set, so
every publish carries a verifiable provenance attestation.

### First release

semantic-release derives the first version from the commits since the last tag.
With no tags in the repository the first merge publishes `1.0.0`.

To stay on the pre-1.0 track, bootstrap `0.1.0` before enabling automation:

```bash
git tag -a v0.1.0 -m "v0.1.0"
git push origin v0.1.0
npm ci
npm run pack:check
npm publish ./dist/fluent-ng --access public
```

The tag and the npm version must both exist. A tag without a published package
leaves a gap in the version history; a published package without a tag makes the
next automated release repeat the same version.

## Dry run

Once the repository has commit history, the release logic can be inspected
locally:

```bash
npm run release:dry
```

The GitHub plugin verifies credentials even in dry-run mode, so export a token
first:

```powershell
$env:GITHUB_TOKEN = '<token with repo scope>'
npm run release:dry
```

## Manual fallback

Use only when the workflow cannot run and the worktree is clean:

```bash
npm ci
npm run verify
npm run pack:check
npm publish ./dist/fluent-ng --provenance --access public
```

Then create the tag and GitHub release for the published version so the next
automated release starts from the right base.

## Troubleshooting

- **`E403` or `EPUBLISHCONFLICT`**: the version already exists on npm. Check
  that the tag matching the published version exists (`git tag --list "v*"`),
  and create the missing tag instead of republishing.
- **`protected branch hook declined`**: grant the release workflow a bypass on
  `main`, or recreate the changelog commit manually.
- **`E401` / `ESETNPMTOKEN`**: the token is missing, expired, or lacks 2FA
  bypass. With trusted publishing, confirm the repository, workflow filename,
  and environment match the npm configuration exactly.
- **No release created**: the merged commits contain no `feat`, `fix`, `perf`,
  or breaking change. Merge a release-worthy commit if a release is genuinely
  required.

## Post-release verification

- Confirm the npm version, provenance badge, and `fluent-ng/styles` export.
- Confirm the `vX.Y.Z` tag and GitHub release point to the release commit.
- Install the published package in a clean Angular 22 workspace.
- Confirm the GitHub Pages showcase deployed.
