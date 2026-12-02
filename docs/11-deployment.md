# 11 — Deployment

- **CLI/editors:** CI publishes `latest` GitHub release with
  `cli-monkey-<target>` binaries, `extension-vscode-monkey-c.vsix`,
  `extension-zed-monkey-c.tar.gz` (+ JetBrains plugin artifacts); `scripts/install.sh` installs from it.
- **Landing:** `packages/landing` static export → GitHub Pages at
  `/monkey`.
- **Consumers:** fr55 CI downloads the Linux CLI binary from `latest`
  for `monkey check apps/`.
