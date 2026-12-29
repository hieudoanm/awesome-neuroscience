# Awesome Neuroscience — Product Specification

Product strategy · Functional requirements · Architecture · Data contract ·
Delivery and operations

> This index is the documentation entry point. The normative implementation set
> is [`00`–`12`](#normative-documents). Where this document and a numbered
> document disagree on implementation detail, the numbered document governs.
> Where documentation and the canonical dataset disagree,
> `packages/data/resources.csv` and `packages/data/schema.json` govern.

## Normative documents

| #   | Document                                                 | Governs                                                         |
| --- | -------------------------------------------------------- | --------------------------------------------------------------- |
| 00  | [`00-overview.md`](00-overview.md)                       | Product vision, users, scope and design principles              |
| 01  | [`01-requirements.md`](01-requirements.md)               | Functional and non-functional requirements                      |
| 02  | [`02-features.md`](02-features.md)                       | User-visible behavior across the README, site and exports       |
| 03  | [`03-user-stories.md`](03-user-stories.md)               | User goals and acceptance scenarios                             |
| 04  | [`04-architecture.md`](04-architecture.md)               | Monorepo layout, data flow and automation boundaries            |
| 05  | [`05-data-model.md`](05-data-model.md)                   | CSV columns, derived fields, collections, schema and exports    |
| 06  | [`06-api-specification.md`](06-api-specification.md)     | Machine-readable interfaces, query parameters and CLI scripts   |
| 07  | [`07-ui-ux-design.md`](07-ui-ux-design.md)               | Information architecture, interaction design and accessibility  |
| 08  | [`08-tech-stack.md`](08-tech-stack.md)                   | Approved technologies, versions and dependency policy           |
| 09  | [`09-testing-strategy.md`](09-testing-strategy.md)       | Validation, tests, coverage, visual checks and acceptance gates |
| 10  | [`10-implementation-plan.md`](10-implementation-plan.md) | Completed phases and forward delivery plan                      |
| 11  | [`11-deployment.md`](11-deployment.md)                   | GitHub Pages deployment, CI release path and rollback           |
| 12  | [`12-operations.md`](12-operations.md)                   | Maintenance, triage, metadata operations and troubleshooting    |

## Product vision

Awesome Neuroscience is a structured, machine-readable database of the
neuroscience ecosystem — not merely a manually edited Awesome list. It curates
tools, datasets, research, education, institutions, companies and communities
with stable identifiers, a consistent taxonomy, verification metadata and
reusable open-data exports.

The dataset is the product. The generated Awesome README, searchable static
website, JSON/CSV/schema mirrors and SQLite export are views of the same
canonical data.

## Target users

| Persona                          | Primary need                                                       | Desired outcome                                                              |
| -------------------------------- | ------------------------------------------------------------------ | ---------------------------------------------------------------------------- |
| Neuroscience researcher          | Find credible tools, datasets and literature by method or modality | Reach an authoritative primary source quickly                                |
| Student or self-directed learner | Discover courses, textbooks, video channels and communities        | Choose appropriate learning resources without SEO noise                      |
| Developer or data scientist      | Consume the catalogue programmatically                             | Use stable IDs and schema-versioned CSV/JSON/SQLite exports                  |
| Contributor                      | Submit or correct a resource with evidence                         | Follow a clear intake path and validation checklist                          |
| Maintainer                       | Keep a large catalogue accurate over time                          | Detect stale links, preserve provenance and regenerate deterministic outputs |

## Current baseline

At the time of writing, the catalogue contains approximately 560 resources, 13
categories, 32 curated collections and 18 derived resource types. Counts are
operational telemetry, not contract guarantees; the canonical source is
`packages/data/resources.csv`.

## Product principles

1. **Canonical data first** — one row per resource in `resources.csv`; no hidden
   copies in UI code.
2. **Stable identity** — resource IDs are permanent lowercase-hyphen identifiers
   and are never renamed or reused.
3. **Evidence over inference** — empty metadata means unknown or not applicable;
   unsupported guesses are worse than blanks.
4. **Static and reusable** — no server runtime is required to browse or consume
   the dataset.
5. **Generated output must be deterministic** — README, JSON, SQLite, public
   mirrors and `llms.txt` are reproducible from source data.
6. **Maintenance is part of the product** — validation, health reporting and
   contribution triage are first-class features.

## Scope summary

In scope:

- curated neuroscience resources across research, software, data, education,
  industry and policy;
- stable taxonomy and resource pages;
- machine-readable open exports;
- curated collections and a manually maintained neuroscience news feed;
- validation, contribution intake and scheduled resource-health reporting.

Out of scope:

- hosting or mirroring primary scientific data;
- endorsing commercial products or providing medical advice;
- becoming a paper citation index or bibliographic database;
- server-side accounts, comments, personalization or analytics;
- automatic removal or rewriting of resources solely because a bot cannot reach
  a URL.

See [`00-overview.md`](00-overview.md) for the full boundary.

## Key artifact map

| Artifact                                                                 | Role                                                             |
| ------------------------------------------------------------------------ | ---------------------------------------------------------------- |
| [`../packages/data/resources.csv`](../packages/data/resources.csv)       | Canonical resource dataset                                       |
| [`../packages/data/collections.json`](../packages/data/collections.json) | Canonical curated collections                                    |
| [`../packages/data/schema.json`](../packages/data/schema.json)           | Versioned machine-readable data contract                         |
| [`../README.md`](../README.md)                                           | Generated Awesome-facing directory view                          |
| [`../packages/landing`](../packages/landing/)                            | Static searchable website                                        |
| [`../packages/landing/public/data`](../packages/landing/public/data/)    | Public CSV/JSON/schema mirrors plus the hand-maintained news CSV |
| `packages/data/resources.db`                                             | Generated local SQLite export (ignored, reproducible)            |
| [`../CONTRIBUTING.md`](../CONTRIBUTING.md)                               | Contributor-facing operational rules                             |

## Reading order

For product context, read `00` → `03`. For implementation work, read `04` →
`09`. For maintenance and release work, read `10` → `12`.
