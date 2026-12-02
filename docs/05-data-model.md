# 05 — Data Model

- **Monkey C AST** — produced by `monkey-parser` over `monkey-syntax`
  definitions; consumed by linter/formatter/LSP.
- **Project model** — `monkey-project` represents a Connect IQ app
  (`manifest.xml`, `monkey.jungle`, `source/*.mc`, `resources/`).
- **Diagnostics** — lint/format findings with file/line/range, shared by
  CLI, LSP and MCP surfaces.
- **SDK bindings** — `monkey-sdk` models the Garmin SDK toolchain
  (build/simulator invocation, device targeting).
- **Release artifacts** — `cli-monkey-<target>`, `extension-vscode-
  monkey-c.vsix`, `extension-zed-monkey-c.tar.gz` under `latest`.
