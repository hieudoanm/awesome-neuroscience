# 03 — User Stories

- **As a Monkey C dev**, I want `monkey check apps/` to lint and
  format-check my project. *Acceptance:* exits non-zero on violations.
- **As a dev**, I want `monkey format --write` to normalize style.
  *Acceptance:* files rewritten per formatter rules.
- **As an editor user**, I want diagnostics + formatting in VS Code/Zed.
  *Acceptance:* extension installs and reports lint results.
- **As CI**, I want a prebuilt Linux `monkey` binary. *Acceptance:*
  fr55 CI downloads `cli-monkey-x86_64-unknown-linux-gnu` from `latest`.
- **As a newcomer**, I want one install command. *Acceptance:*
  `scripts/install.sh` installs CLI + chosen editor(s).
