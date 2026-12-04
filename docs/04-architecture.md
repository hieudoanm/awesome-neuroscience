# 04 — Architecture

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

---

## Crates

| Crate              | Role                                   |
| ------------------ | -------------------------------------- |
| `monkey-cli`       | Thin `monkey` binary (clap)            |
| `monkey-core`      | Shared domain logic                    |
| `monkey-syntax`    | Monkey C syntax definitions            |
| `monkey-parser`    | Monkey C parser → AST                  |
| `monkey-formatter` | Formatting engine                      |
| `monkey-linter`    | Lint rules → diagnostics               |
| `monkey-project`   | Connect IQ project model               |
| `monkey-sdk`       | Garmin SDK delegation (build/simulate) |
| `monkey-lsp`       | Language server                        |
| `monkey-mcp`       | MCP server (`monkey_*` tools)          |

## Surfaces

- CLI commands dispatch to library crates.
- LSP/MCP expose the same engine to editors and AI agents.
- VS Code/Zed extensions are clients of `monkey-lsp`.
- `scripts/install.sh` distributes `latest` release artifacts.

## Key decisions

- Zero-dependency fast CLI; all heavy lifting in library crates.
- SDK delegation: `monkey` orchestrates but never replaces the Garmin
  SDK — builds still require SDK + developer key.
- Deterministic lint/format output so CI can gate on it.
