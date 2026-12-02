# 12 — Operations

See [`architecture.md`](architecture.md) for the crate map.

- **Release contract:** fr55 CI pins the `latest` release artifact name
  `cli-monkey-x86_64-unknown-linux-gnu` — keep release asset names stable.
- **SDK boundary:** builds/simulation need the official Garmin SDK +
  developer key; `monkey` never bundles credentials.
- **Determinism:** `monkey check`/`format` must stay platform-stable —
  CI lint results depend on it.
- **Crate discipline:** CLI stays thin; logic in `monkey-*` crates.
- **Rollback:** release binaries immutable; Pages redeploys from
  `master`.
