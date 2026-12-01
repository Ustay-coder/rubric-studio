# Install Rubric Studio

For the clone-and-setup flow, start at [Quick start and Install](../../README.md#quick-start). Paste the request into your agent, which can clone the repository and run `./setup`. For flags, updates, and removal, see [Setup reference](setup.md).

## Manual installation

1. Download the [v0.4.0 Skill ZIP](https://github.com/Ustay-coder/rubric-studio/releases/download/v0.4.0/rubric-studio-v0.4.0.zip) and extract it.
2. Keep the `rubric-studio/` folder with `SKILL.md`, the three files in `references/`, and `LICENSE`.
3. Choose one destination in your platform guide and copy the entire folder. Avoid an extra nested `rubric-studio/rubric-studio/` level.
4. Open or refresh an agent session, explicitly select the Skill, and confirm its name/version and access to the references.

The manual archive is the Skill itself; it does not include the repository's setup helpers. ChatGPT document attachment is a separate fallback and is not a native installation.

| Environment | Guide | Project location |
|---|---|---|
| Claude Code | [Guide](claude-code.md) | `.claude/skills/rubric-studio/` |
| Codex | [Guide](codex.md) | `.agents/skills/rubric-studio/` |
| Gemini CLI | [Guide](gemini-cli.md) | `.gemini/skills/rubric-studio/` |
| GitHub Copilot | [Guide](github-copilot.md) | `.github/skills/rubric-studio/` |
| Cursor | [Guide](cursor.md) | `.cursor/skills/rubric-studio/` |
| Windsurf / Devin Desktop | [Guide](windsurf.md) | Current `.devin/skills/rubric-studio/`; legacy path explained in guide |
| ChatGPT | [Guide](chatgpt.md) | Provide the complete ZIP for HTML generation; four documents support methodology only |

## Alternative: GitHub CLI

If your GitHub CLI supports `gh skill`, you can install the released Skill directly:

```text
gh skill preview Ustay-coder/rubric-studio rubric-studio
gh skill install Ustay-coder/rubric-studio rubric-studio --agent claude-code --scope project --pin v0.4.0
```

Change the agent according to its guide. The official command is documented by [GitHub CLI](https://cli.github.com/manual/gh_skill_install). It manages its own provenance metadata and can choose a shared discovery path. Do not mix that tracking with this repository's setup receipt; use the installation method that owns your copy.

## Updates and removal

For a setup-managed copy, follow the [setup reference](setup.md). For a manual copy, back up edits outside discovery roots and replace the entire folder from the chosen version. For a GitHub CLI-managed copy, use that tool's version/update controls. Avoid merging files from different releases.

To remove a manual copy, remove only the actual `rubric-studio` folder. Keep other Skills and your generated rubrics/reports.

## Confirmation request

```text
Confirm Rubric Studio is available. Report its SKILL.md name and metadata.version,
whether all three reference files can be read, and whether file creation and
calculation tools are available. Separate file setup, agent discovery, and actual execution.
Do not mark an unread file or unexecuted check successful.
```

The seven guides use public official documentation, checked on 2026-11-30. Local setup mechanics and application behavior are different evidence. Direct seven-app workflow trials remain unperformed; see [compatibility](../compatibility.md). You can contribute a synthetic observation from an app you already use without joining other services.
