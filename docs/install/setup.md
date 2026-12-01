# Setup reference

Clone the repository and let your agent run `./setup`, as shown in the main [README](../../README.md#install). Python 3.10+ is required. On Windows, Git Bash/WSL can run `./setup`; PowerShell users can run `powershell -File .\setup.ps1` with the same arguments. These instructions do not change your execution policy; organization policies can still control script execution.

## Choose one host and scope

```text
./setup --host claude
./setup --host codex
./setup --host cursor
./setup --host gemini
./setup --host copilot
./setup --host devin
```

The default is `claude` at user scope. Choose only the host you want to set up; running one command is sufficient. Aliases are `claude-code`, `gemini-cli`, `github-copilot`, and `windsurf` (the current Devin path). The Windsurf alias does not select an old Cascade global path.

For a project copy:

```text
./setup --host codex --scope project --project "/path/to/project"
```

The project must already exist. Without `--project`, project scope uses the current working directory; when running from the checkout that would mean the checkout itself. User scope uses the current user's home. Never change HOME to select an installation location.

| Host | User scope | Project scope |
|---|---|---|
| claude | `~/.claude/skills/rubric-studio/` | `.claude/skills/rubric-studio/` |
| codex | `~/.agents/skills/rubric-studio/` | `.agents/skills/rubric-studio/` |
| cursor | `~/.cursor/skills/rubric-studio/` | `.cursor/skills/rubric-studio/` |
| gemini | `~/.gemini/skills/rubric-studio/` | `.gemini/skills/rubric-studio/` |
| copilot | `~/.copilot/skills/rubric-studio/` | `.github/skills/rubric-studio/` |
| devin | `~/.config/devin/skills/rubric-studio/` | `.devin/skills/rubric-studio/` |

These are destination paths for copies of `skills/rubric-studio/`, not places to clone the whole repository. Source and destination must be separate. The eleven-file Skill payload and a local `.rubric-studio-install.json` receipt are installed. The receipt records hashes, host, scope, Skill version, and source commit when available; it is not a database or a record of rubric approval.

## Inspect an installation

```text
./setup --status
./setup --host codex --status
./setup --host codex --scope project --project "/path/to/project" --status
```

Status does not install anything. `current` means the managed files match this checkout; it does not mean your application has discovered or executed the Skill. `outdated` means a clean managed copy differs from the source. `modified`, `unmanaged`, and `symlink` identify content setup will preserve. `missing` means no destination exists.

After setup, start or refresh your agent and verify the Skill name/version and access to all references, workspace assets, and the renderer. Use its guide for invocation. File installation and application discovery are separate observations.

## Updates

Review the checkout's remote and local changes, update it with `git pull --ff-only` when appropriate, then rerun setup with the same host/scope. Setup updates a clean managed copy and leaves an identical copy unchanged. A replacement failure attempts to restore the previous directory.

Setup does not overwrite unmanaged folders, locally changed files, extra content, or symlink destinations. This includes a previous manual/ZIP installation without a setup receipt. Back it up outside the discovery directories before replacing it, or continue using the manual installation method. Setup has no `--force` option and does not add background updates or persistent agent rules.

## Removal

Inspect the actual path with `--status`, preserve any local edits, and remove only that host's `rubric-studio` destination using your file manager. Keep generated rubrics and reports. Remove the source checkout separately if you no longer need it. Existing platform guides also describe disabling a Skill without deleting files.

## ChatGPT and verification scope

The ChatGPT setup option prints the complete payload and distinguishes the full-bundle HTML path from four-document methodology use. It writes no installation and cannot register a native ChatGPT Skill or plugin.

The installer has local filesystem tests, including six native destination mappings, idempotency, update behavior, protection of existing content, and rollback on an injected failure. These are not application workflow tests or certification. The PowerShell wrapper has not been executed in the current macOS verification environment. Official host sources are linked in the [platform guides](README.md) and [source record](../sources.md).

Maintainer check: `python3 -m unittest discover -s tests -p test_install.py -v` from the repository root.

A clean receipt-managed v0.3 installation can be upgraded to v0.4. Modified or unrecognized files are preserved. Workspace output belongs in the chosen output folder, not inside the installed Skill.
