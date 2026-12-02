# 08 — Tech Stack

| Layer        | Technology                                       |
| ------------ | ------------------------------------------------ |
| Core         | Rust (Cargo workspace `crates/*`)                |
| CLI          | `monkey-cli` — clap, thin                        |
| Parsing      | `monkey-parser` + `monkey-syntax`                |
| Tooling      | `monkey-formatter`, `monkey-linter`, `monkey-project`, `monkey-sdk` |
| Editor proto | `monkey-lsp` (LSP), `monkey-mcp` (MCP)           |
| Extensions   | VS Code (TS→.vsix), Zed (Tree-sitter), JetBrains (Kotlin) |
| Landing      | Next.js static export → GitHub Pages             |
| Target       | Garmin Connect IQ Monkey C via official SDK      |
| Install      | `scripts/install.sh` over `latest` release       |
| CI           | GitHub Actions → releases + Pages                |
