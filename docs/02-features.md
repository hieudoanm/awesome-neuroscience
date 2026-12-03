# 02 — Features

| Feature     | Crate/surface                         | Description                      |
| ----------- | ------------------------------------- | -------------------------------- |
| CLI         | monkey-cli                            | format/lint/check/build commands |
| Core        | monkey-core                           | Shared domain logic              |
| Formatter   | monkey-formatter                      | Monkey C formatting              |
| Linter      | monkey-linter                         | Lint rules                       |
| Parser      | monkey-parser                         | Monkey C parsing                 |
| Syntax      | monkey-syntax                         | Syntax definitions               |
| Project     | monkey-project                        | CIQ project model                |
| SDK         | monkey-sdk                            | Garmin SDK delegation            |
| LSP         | monkey-lsp                            | Language server                  |
| MCP         | monkey-mcp                            | MCP tools                        |
| VS Code ext | packages/extensions/editors/vscode    | .vsix                            |
| Zed ext     | packages/extensions/editors/zed       | Zed extension (Tree-sitter)      |
| JetBrains   | packages/extensions/editors/jetbrains | IntelliJ plugin (Kotlin)         |
| Landing     | packages/landing                      | Next.js site → GitHub Pages      |
| Installer   | scripts/install.sh                    | CLI + editor one-shot install    |
