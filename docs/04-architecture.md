# 04 — Architecture

See [`architecture.md`](architecture.md) for details.

- **`crates/monkey-cli`** — thin clap binary dispatching to library crates.
- **`crates/monkey-{core,formatter,linter,parser,project,sdk,syntax}`** —
  domain crates; CLI stays thin, logic lives here.
- **`crates/monkey-lsp`** — language server (diagnostics, formatting,
  navigation) consumed by editor extensions.
- **`crates/monkey-mcp`** — MCP server exposing toolchain tools.
- **`packages/extensions/editors/vscode`** — TypeScript extension → `.vsix`.
- **`packages/extensions/editors/zed`** — Zed extension (WASM/Rust-backed).
- **`packages/landing`** — Next.js static site → GitHub Pages.
- **`scripts/install.sh`** — downloads `latest` release artifacts
  (CLI binary, `.vsix`, Zed tarball).
