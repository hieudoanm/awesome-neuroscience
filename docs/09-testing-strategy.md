# 09 — Testing Strategy

- **Rust tests** — `cargo test --workspace` across crates; fixture
  `.mc`/`.jungle` projects for parser/linter/formatter.
- **Determinism** — `monkey check`/`format` output stable across
  platforms (CI relies on it).
- **LSP/MCP** — protocol-level tests where feasible.
- **Extensions** — build checks (`pnpm run package` → `.vsix`).
- **Gates** — clippy `-D warnings`, fmt clean.
- **Acceptance:** `cargo test --workspace` green; `monkey check` passes
  on clean projects and fails on seeded violations.
