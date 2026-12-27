# Changelog

## 1.0.6

- Try a shipping threshold regression and open context links for the selected demonstration.

## 1.0.5

- Resolve relative `--python` paths from the caller's directory before changing test directories. Keep virtual environment symlinks intact and look up bare commands on `PATH`.

## 1.0.4

- Preserve the Git index timestamp on the private copy so rapid, same-size edits appear in the changed-file list and can demonstrate a regression.

## 1.0.3

- Treat a module skipped during pytest collection as a blocker. Even when another test catches the fix, the verdict is `inconclusive`.
- Show the Markdown report path on stderr and explain how to resolve missing baseline imports.

## 1.0.2

- Run `bugbix toy` in a new directory to try a bundled pricing regression and inspect the evidence without a project of your own.

## 1.0.1

- Keep working-tree Git diff refreshes in a private index copy.
- Verify byte-identical index preservation after a stat-only timestamp change while detecting a legitimate regression fix.
- Clarify the README repeat range and test-path sentence, and distinguish the dated alpha decision from the released v1 scope.

## 1.0.0

2026-10-06

- Establish the v1 CLI, verdict/exit and report schema 2 stability contract for selected Python regression checks.
- Retain the verified unittest/pytest engine, final xfail/xpass handling and original-checkout preservation behavior.
- Deliver a prebuilt wheel and installable source archive with MIT licensing and SHA256 checksums.
- Verify both actual artifacts in fresh environments, including positive/negative verdicts, recovery and checkout preservation.
- Gate main-branch release publication on the existing Windows/Linux and Python 3.11/3.12 checks and complete artifact verification.

## 0.4.0a2 — pytest outcome correction

- Record final pytest outcomes after expected-failure processing; mixed suites containing xfail or xpass remain inconclusive.
- Preserve ordinary assertion failures, runtime errors, and existing unittest behavior.
- Align the package, CLI, and report version.

## 0.4.0a1 — public alpha

- Compare selected unittest or pytest cases on a Git baseline and a committed or working-tree fix.
- Run each side twice by default and save source snapshots, hashes, structured outcomes, and raw logs.
- Reject weak tests that pass on old code, setup errors, skipped tests, changed inputs, and test-only changes.
- Show a short actionable cause for runner errors while retaining the full trace.
- Validate the packaged command on merged public fixes in boltons and more-itertools; document the humanize build-setup limit.

The alpha is focused on Python projects with a known pre-fix commit. See
[VERIFICATION.md](VERIFICATION.md) for observed results and limits.
