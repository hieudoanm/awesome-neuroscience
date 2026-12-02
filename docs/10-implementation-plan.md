# 10 — Implementation Plan

Delivered phases:

1. **Core** — syntax/parser/AST, formatter, linter, project model.
2. **CLI** — `monkey` binary with check/format/build commands.
3. **Editor proto** — `monkey-lsp`, `monkey-mcp`.
4. **Extensions** — VS Code `.vsix`, Zed extension.
5. **Distribution** — `scripts/install.sh`, `latest` release pipeline,
   landing site.

Future candidates: additional editor hosts, deeper SDK integration,
watchface-specific lint rules.
