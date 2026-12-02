# monkey — Product Specification

Product strategy · Functional requirements · Architecture · Data model ·
Delivery roadmap

> This document is the product-strategy source. The normative implementation set
> is [`00`–`12`](#normative-documents). Where this document and the numbered
> documents disagree on implementation detail, the numbered documents govern.

## Normative documents

| #   | Document                                                 | Governs                                                      |
| --- | -------------------------------------------------------- | ------------------------------------------------------------ |
| 00  | [`00-overview.md`](00-overview.md)                       | Product vision and scope                                     |
| 01  | [`01-requirements.md`](01-requirements.md)               | Functional/non-functional requirements                       |
| 02  | [`02-features.md`](02-features.md)                       | User-visible behaviour                                       |
| 03  | [`03-user-stories.md`](03-user-stories.md)               | User goals and acceptance scenarios                          |
| 04  | [`04-architecture.md`](04-architecture.md)               | Crate boundaries, CLI/LSP/MCP surfaces                       |
| 05  | [`05-data-model.md`](05-data-model.md)                   | AST, project model, SDK bindings                             |
| 06  | [`06-api-specification.md`](06-api-specification.md)     | CLI commands, LSP, MCP tools, extension surfaces             |
| 07  | [`07-ui-ux-design.md`](07-ui-ux-design.md)               | CLI output, editor UX, landing site                          |
| 08  | [`08-tech-stack.md`](08-tech-stack.md)                   | Allowed technologies and dependency policy                   |
| 09  | [`09-testing-strategy.md`](09-testing-strategy.md)       | Test layers, fixtures, acceptance criteria                   |
| 10  | [`10-implementation-plan.md`](10-implementation-plan.md) | Phased delivery plan                                         |
| 11  | [`11-deployment.md`](11-deployment.md)                   | CI, releases, GitHub Pages                                   |
| 12  | [`12-operations.md`](12-operations.md)                   | Operations: monitoring, security, rollback                   |

---

## 1. Product vision

The modern, Rust-powered developer toolchain for Garmin Connect IQ and
Monkey C: a fast zero-dependency CLI plus VS Code, Zed and JetBrains extensions.
Builds/simulation delegate to the official Garmin SDK.

## 2. Target users

| Persona        | Primary need                        | Desired outcome                  |
| -------------- | ----------------------------------- | -------------------------------- |
| Monkey C dev   | Format/lint/check CIQ projects      | `monkey check|format|build`     |
| Editor user    | IDE support                         | VS Code / Zed extensions         |

## 3. Scope and priorities

- **P0** — `monkey` CLI (format, lint, parse, check, build delegation),
  `monkey-lsp`, `monkey-mcp`, VS Code + Zed extensions, landing site.
- **P1** — additional editor integrations.

## 4. Functional requirements

See [`01-requirements.md`](01-requirements.md).

## 5. User journeys

### Journey A — Check a project

1. `monkey check apps/` → lint + format-check across `.mc`/`.jungle`.

### Journey B — Editor support

1. Install the VS Code/Zed extension → diagnostics, formatting,
   navigation in Monkey C files.

## 6. Application surface

| Surface                    | Purpose                                   |
| -------------------------- | ----------------------------------------- |
| `crates/monkey-*`          | CLI, core, formatter, linter, parser, project, sdk, syntax, lsp, mcp |
| `packages/extensions/{vscode,zed,jetbrains}` | Editor extensions |
| `packages/landing`         | Next.js site → GitHub Pages               |
| `scripts/install.sh`       | One-command CLI+editor installer          |

## 7. Technical architecture

See [`04-architecture.md`](04-architecture.md) and [`architecture.md`](architecture.md).

## 8. Current implementation status

Full crate suite + both editor extensions + landing implemented; CI
publishes `latest` release binaries consumed by fr55 CI.

## 9. Non-functional requirements

See [`01-requirements.md`](01-requirements.md).

## 10. Design and UX

See [`07-ui-ux-design.md`](07-ui-ux-design.md).

## 11. Testing strategy

See [`09-testing-strategy.md`](09-testing-strategy.md).

## 12. Deployment

See [`11-deployment.md`](11-deployment.md) and [`12-operations.md`](12-operations.md).

## 13. Contributing

See [`CONTRIBUTING.md`](../CONTRIBUTING.md) and [`AGENTS.md`](../AGENTS.md).

## 14. License

See [LICENSE](../LICENSE) (MIT).
