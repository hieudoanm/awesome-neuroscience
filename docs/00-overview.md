# 00 — Overview

Product vision and scope for `monkey`.

- **What it is:** the Monkey C / Garmin Connect IQ toolchain — a Rust CLI
  (`monkey`) for format/lint/parse/check plus VS Code and Zed extensions.
  Building and simulation delegate to the official Garmin SDK.
- **Why it exists:** Monkey C lacks modern tooling; `monkey` provides
  fast, zero-dependency lint/format/check and editor integration.
- **Surfaces:** `crates/monkey-*` (cli, core, formatter, linter, parser,
  project, sdk, syntax, lsp, mcp), `packages/extensions/{vscode,zed}`,
  `packages/landing`, `scripts/install.sh`.
- **Scope boundary:** `monkey` does not replace the Garmin SDK — it
  wraps/extends it; builds still require the SDK + developer key.
