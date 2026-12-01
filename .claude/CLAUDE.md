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

**versionr in this repo.** One product, `scratchyfish`, owns all of `websites/main/` and keeps its version in the `version` in its `package.json`. Everything else beside the apps under `websites/`, and any repo file their install or build steps reach, is a build input they share, listed under `shared` in `.versionr.json` (`websites/.npmrc`, `websites/external`, `websites/package.json`, `websites/pnpm-lock.yaml`, `websites/pnpm-workspace.yaml`, `websites/tools`): a change there -- a submodule advance included, since proj's submodule commits run the hook -- bumps the product. Those directories are also `covered`: a changed file there that belongs to no product and is not shared fails `versionr verify`, so an app missing from `.versionr.json` stops the deploy instead of shipping unversioned. No product has a CLI (`clis: []`), so the `--version` rule above has nothing to apply to. Files outside those paths (README and other prose, `.claude/`, repo config) bump nothing. The `version` in a private `package.json` (`0.1.0`, the pnpm workspace default) is a placeholder nothing reads, never the site's version: that is only the file `.versionr.json` names. The hook is a pre-commit hook in the repo's hooks directory (`git rev-parse --git-path hooks`, or `core.hooksPath` when set), so a clone that never ran `versionr hook install` commits without it. shipr's `[test]` catches that: `versionr verify` fails when `SHIPR_BASE..SHIPR_COMMIT` changed a product without moving its version, judging the commits alone, never the working tree.
