# Operations — monkey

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
