# Architecture — monkey

## Crates

| Crate           | Role                                          |
| --------------- | --------------------------------------------- |
| `monkey-cli`    | Thin `monkey` binary (clap)                   |
| `monkey-core`   | Shared domain logic                           |
| `monkey-syntax` | Monkey C syntax definitions                   |
| `monkey-parser` | Monkey C parser → AST                         |
| `monkey-formatter` | Formatting engine                         |
| `monkey-linter` | Lint rules → diagnostics                      |
| `monkey-project`| Connect IQ project model                      |
| `monkey-sdk`    | Garmin SDK delegation (build/simulate)        |
| `monkey-lsp`    | Language server                               |
| `monkey-mcp`    | MCP server (`monkey_*` tools)                 |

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
