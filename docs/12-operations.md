# 12 — Operations

See [`04-architecture.md`](04-architecture.md) for the crate map.

- **Release contract:** fr55 CI pins the `latest` release artifact name
  `cli-monkey-x86_64-unknown-linux-gnu` — keep release asset names stable.
- **SDK boundary:** builds/simulation need the official Garmin SDK +
  developer key; `monkey` never bundles credentials.
- **Determinism:** `monkey check`/`format` must stay platform-stable —
  CI lint results depend on it.
- **Crate discipline:** CLI stays thin; logic in `monkey-*` crates.
- **Rollback:** release binaries immutable; Pages redeploys from
  `master`.

---

## Build & test

```bash
cargo build --workspace   # crates/
cargo test --workspace
cargo clippy --workspace --all-targets -- -D warnings
cargo fmt --all -- --check
pnpm install && pnpm -r build   # packages/ (extensions + landing)
```

## Install / release

`scripts/install.sh` installs CLI + editors from the `latest` release.
CI publishes `cli-monkey-<target>`, `extension-vscode-monkey-c.vsix`,
`extension-zed-monkey-c.tar.gz`.

## Consumers

fr55 CI downloads `cli-monkey-x86_64-unknown-linux-gnu` from `latest`
to run `monkey check apps/` — release asset names are a contract.

## Debugging

- Lint false positives: check rules in `monkey-linter` against the
  `monkey-parser` AST.
- Format diffs: run `monkey format` (no `--write`) to preview.
- SDK build failures: verify SDK path + developer key; `monkey` only
  delegates.
