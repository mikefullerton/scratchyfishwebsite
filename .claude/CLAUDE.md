<!-- versionr:begin -->
## Versioning (versionr) — MANDATORY

This repo is versioned by **versionr** (`/versionr`). Versions are `major.minor.revision`.

- **Every commit bumps the revision** of each product it touches. The pre-commit hook does it;
  if `versionr hook status` is not `installed`, run `versionr hook install`.
- **A release bumps the minor** (zeroing revision): `versionr release --product NAME`.
- **Major bumps only when the user explicitly asks** (zeroing minor and revision):
  `versionr bump major --product NAME --user-requested-major`.
- **Every CLI answers `--version`** with its product's version; `versionr check` verifies.
- Products and where each keeps its version: `.versionr.json` (`versionr show`).
<!-- versionr:end -->

**versionr in this repo.** One product, `scratchyfish`, owns all of `websites/main/` and keeps its version in the `version` in its `package.json`. No product has a CLI (`clis: []`), so the `--version` rule above has nothing to apply to. Files outside every product's path (docs, `.claude/`, repo config) bump nothing. The hook lives in the shared `.git/hooks`, so every worktree on a machine that ran `versionr hook install` has it; a clone that didn't is caught by shipr's gate, whose `[test]` fails when `SHIPR_BASE..tip` changed a product without moving its version.
