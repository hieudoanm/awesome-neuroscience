# 01 — Requirements

## Functional requirements

- **FR-1** `monkey check <path>` — lint + format-check `*.mc`/`*.jungle`.
- **FR-2** `monkey format [--write]` — apply Monkey C formatting.
- **FR-3** Parse Monkey C source (`monkey-parser`/`monkey-syntax`).
- **FR-4** Project model for Connect IQ apps (`monkey-project`).
- **FR-5** SDK delegation for build/simulation (`monkey-sdk`).
- **FR-6** `monkey-lsp` — language server for editors.
- **FR-7** `monkey-mcp` — MCP server exposing toolchain operations.
- **FR-8** VS Code extension (`.vsix`) + Zed extension.
- **FR-9** Landing site → GitHub Pages; `scripts/install.sh` installs
  CLI + editors from the `latest` release.

## Non-functional requirements

- **NFR-1** Zero-dependency fast CLI (Rust); `cargo test --workspace` +
  clippy `-D warnings` + fmt clean.
- **NFR-2** CLI stays thin; logic in `monkey-*` library crates.
- **NFR-3** `monkey check` must be deterministic across platforms (CI
  consumes the Linux binary for fr55 linting).
- **NFR-4** Never commit SDK credentials or local machine paths.
