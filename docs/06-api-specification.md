# 06 — API Specification

## CLI (`monkey`)

Subcommands: `format`, `lint`, `check`, `tokens`, `parse`, `doctor`,
`sdk`, `device`, `project`, `build`, `run`, `mcp`, `lsp`.

- `monkey check <path>` — lint + format-check `*.mc`/`*.jungle`.
- `monkey format [--write] <paths>` — format Monkey C/Jungle sources.
- `monkey build`/`run` — delegate to the Garmin SDK via `monkey-sdk`
  (`monkeyc -f monkey.jungle -d <device> -o bin/<pkg>.prg -y <key> -w`,
  then `monkeydo`).

## LSP (`monkey-lsp`)

Standard language-server protocol: diagnostics, formatting, hover,
definition over Monkey C sources.

## MCP (`monkey-mcp`)

Stdio JSON-RPC server exposing toolchain operations as `monkey_*` tools.

## Editor extensions

- VS Code: `.vsix` bundling the LSP client.
- Zed: extension tarball (Tree-sitter grammar + formatter CLI).
- JetBrains: IntelliJ plugin (file types, highlighting, inspections,
  CLI actions).
