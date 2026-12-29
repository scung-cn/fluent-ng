# Security Policy

## Supported versions

Security fixes are provided for the latest published minor release. Before a
stable release, security fixes target the current `0.x` line.

| Version | Supported |
| --- | --- |
| Latest release | Yes |
| Older releases | Best effort |

## Reporting a vulnerability

Do not open a public issue for a security vulnerability.

Use the repository's **Security > Report a vulnerability** workflow to submit a
private GitHub Security Advisory. If private reporting is unavailable, contact
a maintainer privately through their GitHub profile.

Include:

- Affected package version and Angular version.
- A minimal reproduction or proof of concept.
- Security impact and realistic attack conditions.
- Any known workaround.

Maintainers will acknowledge the report, validate the issue, coordinate a fix,
and publish an advisory and patched release when appropriate. Please allow a
reasonable remediation window before public disclosure.

## Dependency reports

Report vulnerable dependencies through the same private channel. Include the
affected dependency path and whether the vulnerable code is reachable from the
library.
