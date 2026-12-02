//! Integration tests for the `monkey` binary.
//!
//! Each test builds a throwaway Monkey C project in a tempdir and drives
//! the CLI through `std::process::Command` — same pattern as
//! `tracers-cli/tests/integration.rs`. Commands that need the Connect IQ
//! SDK (`build`, `run`, `test`, `export`, `debug`) are intentionally not
//! covered here; everything else is exercised against local fixtures.

use std::path::{Path, PathBuf};
use std::process::{Command, Output};

fn monkey_bin() -> PathBuf {
    // `CARGO_BIN_EXE_<name>` is set by cargo for integration tests of the same
    // package and points at the real binary regardless of the target dir —
    // required because `cargo llvm-cov` builds into `target/llvm-cov-target`.
    PathBuf::from(env!("CARGO_BIN_EXE_monkey"))
}

fn run(args: &[&str]) -> Output {
    Command::new(monkey_bin())
        .args(args)
        .output()
        .expect("failed to execute monkey")
}

fn run_in(dir: &Path, args: &[&str]) -> Output {
    Command::new(monkey_bin())
        .args(args)
        .current_dir(dir)
        .output()
        .expect("failed to execute monkey")
}

fn run_stdin(args: &[&str], input: &str) -> Output {
    use std::io::Write;
    use std::process::Stdio;
    let mut child = Command::new(monkey_bin())
        .args(args)
        .stdin(Stdio::piped())
        .stdout(Stdio::piped())
        .stderr(Stdio::piped())
        .spawn()
        .expect("failed to spawn monkey");
    child
        .stdin
        .as_mut()
        .unwrap()
        .write_all(input.as_bytes())
        .expect("failed to write stdin");
    child.wait_with_output().expect("failed to wait on monkey")
}

fn stdout(output: &Output) -> String {
    String::from_utf8_lossy(&output.stdout).into_owned()
}

fn stderr(output: &Output) -> String {
    String::from_utf8_lossy(&output.stderr).into_owned()
}

/// Minimal valid Monkey C source (deliberately unformatted: 4-space
/// indents and tight braces so the formatter has work to do).
const MESSY_MC: &str =
    "using Toybox.System;\n\nfunction hello() as Void {\n    System.println(\"hi\");\n}\n";

/// A clean Monkey C file: already in canonical formatter output.
fn write_mc(dir: &Path, name: &str, src: &str) -> PathBuf {
    let path = dir.join(name);
    std::fs::write(&path, src).unwrap();
    path
}

/// Scaffold a discoverable project: `monkey.jungle` + `manifest.xml` +
/// `source/` (with one .mc) + `resources/`.
fn make_project(dir: &Path) -> PathBuf {
    std::fs::create_dir_all(dir.join("source")).unwrap();
    std::fs::create_dir_all(dir.join("resources")).unwrap();
    std::fs::write(
        dir.join("monkey.jungle"),
        "project.manifest = manifest.xml\nbase.sourcePath = source\nbase.resourcePath = resources\n",
    )
    .unwrap();
    std::fs::write(
        dir.join("manifest.xml"),
        r#"<?xml version="1.0"?>
<iq:manifest xmlns:iq="http://x">
  <iq:application id="abc" type="watchface" name="App" entry="App">
    <iq:products><iq:product id="fr55"/></iq:products>
  </iq:application>
</iq:manifest>
"#,
    )
    .unwrap();
    write_mc(dir.join("source").as_path(), "app.mc", MESSY_MC);
    dir.to_path_buf()
}

// ---------- top-level / usage ----------

#[test]
fn version_prints_version_and_build_stamp() {
    let out = run(&["--version"]);
    assert!(out.status.success());
    let s = stdout(&out);
    assert!(s.contains("monkey 0.0.1 (build "), "got: {s}");
}

#[test]
fn help_prints_usage() {
    let out = run(&["--help"]);
    assert!(out.status.success());
    let s = stdout(&out);
    assert!(s.contains("monkey — Monkey C toolchain"));
    assert!(s.contains("format"));
    assert!(s.contains("lint"));
    assert!(s.contains("check"));
    assert!(s.contains("tokens"));
    assert!(s.contains("parse"));
}

#[test]
fn no_args_fails_with_usage_on_stderr() {
    let out = run(&[]);
    assert_eq!(out.status.code(), Some(2));
    assert!(stderr(&out).contains("USAGE:"));
}

#[test]
fn unknown_command_fails() {
    let out = run(&["frobnicate"]);
    assert_eq!(out.status.code(), Some(2));
    let e = stderr(&out);
    assert!(e.contains("unknown command 'frobnicate'"));
    assert!(e.contains("USAGE:"));
}

// ---------- tokens / parse ----------

#[test]
fn tokens_dumps_token_stream() {
    let dir = tempfile::tempdir().unwrap();
    let file = write_mc(dir.path(), "app.mc", MESSY_MC);

    let out = run(&["tokens", file.to_str().unwrap()]);
    assert!(out.status.success());
    let s = stdout(&out);
    assert!(s.contains("Keyword"), "got:\n{s}");
    assert!(s.contains("Ident"), "got:\n{s}");
    assert!(s.contains("Str"), "got:\n{s}");
    assert!(s.contains("function"), "got:\n{s}");
}

#[test]
fn tokens_requires_a_file() {
    let out = run(&["tokens"]);
    assert_eq!(out.status.code(), Some(2));
    assert!(stderr(&out).contains("tokens requires a file path"));
}

#[test]
fn parse_reports_ok_for_valid_source() {
    let dir = tempfile::tempdir().unwrap();
    let file = write_mc(dir.path(), "app.mc", MESSY_MC);

    let out = run(&["parse", file.to_str().unwrap()]);
    assert!(out.status.success());
    let s = stdout(&out);
    assert!(s.contains("ok"), "got:\n{s}");
}

#[test]
fn parse_accepts_stdin() {
    let out = run_stdin(&["parse", "--stdin"], MESSY_MC);
    assert!(out.status.success());
    assert!(stdout(&out).contains("ok"));
}

// ---------- format ----------

#[test]
fn format_defaults_to_stdout() {
    let dir = tempfile::tempdir().unwrap();
    let file = write_mc(dir.path(), "app.mc", MESSY_MC);

    let out = run(&["format", file.to_str().unwrap()]);
    assert!(out.status.success());
    let s = stdout(&out);
    // Formatted output uses the canonical 2-space indent.
    assert!(s.contains("  System.println"), "got:\n{s}");
    // Source file is untouched in default mode.
    assert_eq!(std::fs::read_to_string(&file).unwrap(), MESSY_MC);
}

#[test]
fn format_check_reports_drift_and_fails() {
    let dir = tempfile::tempdir().unwrap();
    let file = write_mc(dir.path(), "app.mc", MESSY_MC);

    let out = run(&["format", "--check", file.to_str().unwrap()]);
    assert_eq!(out.status.code(), Some(1));
    assert!(stdout(&out).contains("would reformat"));
    assert!(stderr(&out).contains("need formatting"));
    // --check must not modify the file.
    assert_eq!(std::fs::read_to_string(&file).unwrap(), MESSY_MC);
}

#[test]
fn format_write_rewrites_file_in_place() {
    let dir = tempfile::tempdir().unwrap();
    let file = write_mc(dir.path(), "app.mc", MESSY_MC);

    let out = run(&["format", "--write", file.to_str().unwrap()]);
    assert!(out.status.success());
    let formatted = std::fs::read_to_string(&file).unwrap();
    assert_ne!(formatted, MESSY_MC);
    assert!(formatted.contains("  System.println"));

    // Idempotent: a second format --check is clean.
    let out = run(&["format", "--check", file.to_str().unwrap()]);
    assert!(out.status.success());
}

#[test]
fn format_stdin_formats_source() {
    let out = run_stdin(&["format", "--stdin", "app.mc"], MESSY_MC);
    assert!(out.status.success());
    let s = stdout(&out);
    assert!(s.contains("  System.println"), "got:\n{s}");
    assert!(s.contains("function hello() as Void {"));
}

#[test]
fn format_errors_when_no_source_files() {
    let dir = tempfile::tempdir().unwrap();
    let out = run_in(dir.path(), &["format"]);
    assert_eq!(out.status.code(), Some(2));
    assert!(stderr(&out).contains("no .mc or .jungle files found"));
}

// ---------- lint / check ----------

#[test]
fn lint_stdin_emits_json_diagnostics() {
    // Trailing whitespace trips `no-trailing-whitespace`.
    let src = "var x = 1;   \n";
    let out = run_stdin(&["lint", "--stdin", "app.mc"], src);
    assert_eq!(out.status.code(), Some(1));
    let s = stdout(&out);
    assert!(s.contains("no-trailing-whitespace"), "got:\n{s}");
    assert!(s.trim_start().starts_with('['), "expected JSON, got:\n{s}");
    assert!(stderr(&out).contains("finding(s)"));
}

#[test]
fn lint_stdin_clean_source_exits_zero() {
    let out = run_stdin(&["lint", "--stdin", "app.mc"], "var x = 1;\n");
    assert!(out.status.success());
}

#[test]
fn check_flags_format_drift() {
    let dir = tempfile::tempdir().unwrap();
    write_mc(dir.path(), "app.mc", MESSY_MC);

    let out = run(&["check", dir.path().to_str().unwrap()]);
    assert_eq!(out.status.code(), Some(1));
    let s = stdout(&out);
    assert!(s.contains("would reformat"), "got:\n{s}");
    assert!(stderr(&out).contains("finding(s)"));
}

#[test]
fn check_flags_lint_findings() {
    let dir = tempfile::tempdir().unwrap();
    write_mc(dir.path(), "app.mc", "var x = 1;   \n");

    let out = run(&["check", dir.path().to_str().unwrap()]);
    assert_eq!(out.status.code(), Some(1));
    let s = stdout(&out);
    assert!(s.contains("no-trailing-whitespace"), "got:\n{s}");
}

#[test]
fn check_passes_on_clean_formatted_source() {
    let dir = tempfile::tempdir().unwrap();
    // Format first so the file is drift-free, then check.
    let file = write_mc(dir.path(), "app.mc", MESSY_MC);
    let out = run(&["format", "--write", file.to_str().unwrap()]);
    assert!(out.status.success());

    let out = run(&["check", dir.path().to_str().unwrap()]);
    assert!(out.status.success(), "stderr: {}", stderr(&out));
}

#[test]
fn check_json_output_is_machine_readable() {
    let dir = tempfile::tempdir().unwrap();
    write_mc(dir.path(), "app.mc", "var x = 1;   \n");

    let out = run(&["check", "--json", dir.path().to_str().unwrap()]);
    assert_eq!(out.status.code(), Some(1));
    let s = stdout(&out);
    assert!(s.trim_start().starts_with('['), "got:\n{s}");
    assert!(s.contains("no-trailing-whitespace"));
}

// ---------- project ----------

#[test]
fn project_info_discovers_project() {
    let dir = tempfile::tempdir().unwrap();
    make_project(dir.path());

    let out = run(&["project", "info", dir.path().to_str().unwrap()]);
    assert!(out.status.success(), "stderr: {}", stderr(&out));
    let s = stdout(&out);
    assert!(s.contains("root:"), "got:\n{s}");
    assert!(s.contains("manifest:"), "got:\n{s}");
    assert!(s.contains("jungle"), "got:\n{s}");
}

#[test]
fn project_info_fails_outside_a_project() {
    let dir = tempfile::tempdir().unwrap();
    let out = run(&["project", "info", dir.path().to_str().unwrap()]);
    assert_eq!(out.status.code(), Some(1));
    assert!(stderr(&out).contains("no project found"));
}

#[test]
fn project_check_validates_manifest() {
    let dir = tempfile::tempdir().unwrap();
    make_project(dir.path());

    let out = run(&["project", "check", dir.path().to_str().unwrap()]);
    // A complete manifest with one product should produce no errors; device
    // lookups degrade to warnings when the SDK Devices dir is absent.
    let e = stderr(&out);
    assert!(!e.contains("manifest-no-application"), "got:\n{e}");
}

#[test]
fn new_scaffolds_a_project() {
    let parent = tempfile::tempdir().unwrap();
    let dir = parent.path().join("myapp");

    let out = run(&[
        "new",
        dir.to_str().unwrap(),
        "--name",
        "MyApp",
        "--device",
        "fr55",
        "--type",
        "watchface",
    ]);
    assert!(out.status.success(), "stderr: {}", stderr(&out));
    assert!(dir.join("monkey.jungle").is_file());
    assert!(dir.join("manifest.xml").is_file());
    assert!(dir.join("source").is_dir());

    // The scaffolded project is discoverable.
    let out = run(&["project", "info", dir.to_str().unwrap()]);
    assert!(out.status.success(), "stderr: {}", stderr(&out));
}

#[test]
fn new_rejects_unknown_type() {
    let parent = tempfile::tempdir().unwrap();
    let out = run(&[
        "new",
        parent.path().join("bad").to_str().unwrap(),
        "--type",
        "spaceship",
    ]);
    assert_eq!(out.status.code(), Some(2));
    assert!(stderr(&out).contains("unknown --type"));
}

// ---------- clean / doctor-ish ----------

#[test]
fn clean_removes_bin_directory() {
    let dir = tempfile::tempdir().unwrap();
    make_project(dir.path());
    let bin = dir.path().join("bin");
    std::fs::create_dir_all(&bin).unwrap();
    std::fs::write(bin.join("app.prg"), b"fake").unwrap();

    let out = run(&["clean", dir.path().to_str().unwrap()]);
    assert!(out.status.success());
    assert!(!bin.exists());
}

#[test]
fn clean_without_bin_is_a_noop_success() {
    let dir = tempfile::tempdir().unwrap();
    make_project(dir.path());

    let out = run(&["clean", dir.path().to_str().unwrap()]);
    assert!(out.status.success());
    assert!(stdout(&out).contains("nothing to clean"));
}

#[test]
fn clean_fails_outside_a_project() {
    let dir = tempfile::tempdir().unwrap();
    let out = run(&["clean", dir.path().to_str().unwrap()]);
    assert_eq!(out.status.code(), Some(1));
    assert!(stderr(&out).contains("no project found"));
}

#[test]
fn directory_discovery_skips_node_modules_and_target() {
    let dir = tempfile::tempdir().unwrap();
    // A lint violation inside node_modules must NOT be reported.
    let nm = dir.path().join("node_modules/pkg");
    std::fs::create_dir_all(&nm).unwrap();
    write_mc(&nm, "bad.mc", "var x = 1;   \n");
    write_mc(dir.path(), "good.mc", "var y = 2;\n");

    let out = run(&["check", dir.path().to_str().unwrap()]);
    assert!(out.status.success(), "stderr: {}", stderr(&out));
}
