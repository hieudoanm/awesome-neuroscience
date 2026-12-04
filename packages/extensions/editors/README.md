# monkey — editor extensions

Editor integrations for [monkey](https://github.com/hieudoanm/monkey) —
Monkey C / `monkey.jungle` support for Garmin Connect IQ development.

| Editor    | Directory    | Stack           | How it works                                                    |
| --------- | ------------ | --------------- | --------------------------------------------------------------- |
| VS Code   | `vscode/`    | TypeScript      | Syntax, formatting, dark theme, file icons (`monkey-c`)         |
| Zed       | `zed/`       | Rust → wasm     | Highlighting, outline, formatting, Connect IQ preview task      |
| JetBrains | `jetbrains/` | Kotlin + Gradle | Monkey C/Jungle editor support via the IntelliJ platform plugin |

## Build

```bash
# VS Code
pnpm --filter monkey-c build

# Zed
make -C packages/extensions/editors/zed package

# JetBrains
cd packages/extensions/editors/jetbrains && ./gradlew buildPlugin
```

Per-extension READMEs and `AGENTS.md` files document commands, packaging, and
conventions in detail.
