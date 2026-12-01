#!/usr/bin/env python3
"""Copy the canonical Skill into one explicitly selected host's discovery folder."""
import argparse
import hashlib
import json
import os
from pathlib import Path
import re
import shutil
import subprocess
import sys
import tempfile

LEGACY_FILES = ('SKILL.md', 'references/specification.md', 'references/quality-framework.md',
                'references/testing-methodology.md', 'LICENSE')
FILES = LEGACY_FILES + ('references/html-workspace.md', 'assets/workspace/template.html',
                        'assets/workspace/styles.css', 'assets/workspace/core.js',
                        'assets/workspace/ui.js', 'scripts/render_workspace.py')
RECEIPT = '.rubric-studio-install.json'
PROJECT_ROOTS = {'claude': '.claude/skills', 'codex': '.agents/skills',
                 'cursor': '.cursor/skills', 'gemini': '.gemini/skills',
                 'copilot': '.github/skills', 'devin': '.devin/skills'}
USER_ROOTS = {'claude': '.claude/skills', 'codex': '.agents/skills',
              'cursor': '.cursor/skills', 'gemini': '.gemini/skills',
              'copilot': '.copilot/skills', 'devin': '.config/devin/skills'}
ALIASES = {'claude-code': 'claude', 'gemini-cli': 'gemini',
           'github-copilot': 'copilot', 'windsurf': 'devin'}


class InstallError(Exception):
    pass


def digest(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def source_info(source):
    for name in FILES:
        path = source / name
        if any((source / parent).is_symlink() for parent in path.relative_to(source).parents):
            raise InstallError(f'Symlinked source parent: {path}')
        if not path.is_file() or path.is_symlink():
            raise InstallError(f'Missing or symlinked source file: {path}')
    text = (source / 'SKILL.md').read_text(encoding='utf-8')
    if not re.search(r'^name: rubric-studio\s*$', text, re.M):
        raise InstallError('Source SKILL.md does not identify rubric-studio.')
    version = re.search(r'^  version: "([0-9]+\.[0-9]+\.[0-9]+)"\s*$', text, re.M)
    if not version:
        raise InstallError('Cannot read metadata.version from source SKILL.md.')
    return version[1], {name: digest(source / name) for name in FILES}


def destination(host, scope, project, home):
    root = home / USER_ROOTS[host] if scope == 'user' else project / PROJECT_ROOTS[host]
    return root / 'rubric-studio'


def inspect_install(dest):
    if dest.is_symlink():
        return 'symlink', None
    if not dest.exists():
        return 'missing', None
    if not dest.is_dir():
        return 'unmanaged', None
    receipt_path = dest / RECEIPT
    if not receipt_path.is_file() or receipt_path.is_symlink():
        return 'unmanaged', None
    try:
        receipt = json.loads(receipt_path.read_text(encoding='utf-8'))
        if not isinstance(receipt, dict):
            return 'unmanaged', None
        if receipt.get('installer') != 'rubric-studio-setup' or receipt.get('format') != 1:
            return 'unmanaged', None
        hashes = receipt['files']
        known = next((names for names in (FILES, LEGACY_FILES) if isinstance(hashes, dict) and set(hashes) == set(names)), None)
        if known is None or not isinstance(receipt['skill_version'], str) or not re.fullmatch(r'[0-9]+\.[0-9]+\.[0-9]+', receipt['skill_version']):
            return 'unmanaged', None
        expected_dirs = {str(parent) for name in known for parent in Path(name).parents if str(parent) != '.'}
        if any(not isinstance(value, str) or not re.fullmatch(r'[0-9a-f]{64}', value) for value in hashes.values()):
            return 'unmanaged', None
        paths = list(dest.rglob('*'))
        entries = {p.relative_to(dest).as_posix() for p in paths}
        if any(p.is_symlink() for p in paths) or entries != set(known) | {RECEIPT} | expected_dirs:
            return 'modified', receipt
        for name in known:
            path = dest / name
            if path.is_symlink() or not path.is_file() or digest(path) != hashes[name]:
                return 'modified', receipt
        return 'managed', receipt
    except (OSError, ValueError, KeyError, TypeError):
        return 'unmanaged', None


def install(source, dest, host, scope, commit=None):
    version, hashes = source_info(source)
    source = source.resolve()
    resolved = dest.resolve()
    if resolved == source or source in resolved.parents or resolved in source.parents:
        raise InstallError('Installation must be separate from the canonical source folder.')
    state, old = inspect_install(dest)
    if state not in ('missing', 'managed'):
        raise InstallError(f'{dest}: existing {state} content was preserved. Move it outside the skills directory or use the manual guide.')
    if old and old['files'] == hashes:
        return 'unchanged', version
    dest.parent.mkdir(parents=True, exist_ok=True)
    stage = Path(tempfile.mkdtemp(prefix='.rubric-studio-stage-', dir=dest.parent))
    backup = None
    try:
        for name in FILES:
            target = stage / name
            target.parent.mkdir(parents=True, exist_ok=True)
            shutil.copyfile(source / name, target)
        receipt = {'format': 1, 'installer': 'rubric-studio-setup', 'skill_version': version,
                   'host': host, 'scope': scope, 'source_commit': commit, 'files': hashes}
        (stage / RECEIPT).write_text(json.dumps(receipt, indent=2) + '\n', encoding='utf-8')
        # Recheck after staging: preserve edits made while the copy was being prepared.
        current, current_receipt = inspect_install(dest)
        if current != state or current_receipt != old:
            raise InstallError(f'{dest}: installation changed during setup; nothing replaced.')
        if state == 'managed':
            backup = Path(tempfile.mkdtemp(prefix='.rubric-studio-backup-', dir=dest.parent))
            backup.rmdir()
            os.replace(dest, backup)
        try:
            os.replace(stage, dest)
        except OSError:
            if backup is not None:
                os.replace(backup, dest)
                backup = None
            raise
        if backup is not None:
            shutil.rmtree(backup)
            backup = None
        return ('updated' if state == 'managed' else 'installed'), version
    finally:
        if stage.exists():
            shutil.rmtree(stage)


def main(argv=None):
    if sys.version_info < (3, 10):
        print('Rubric Studio setup requires Python 3.10+.', file=sys.stderr)
        return 1
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--host', choices=sorted(set(PROJECT_ROOTS) | set(ALIASES) | {'chatgpt'}),
                        help='Target host; defaults to claude. Legacy Windsurf users: see the guide.')
    parser.add_argument('--scope', choices=['user', 'project'], default='user')
    parser.add_argument('--project', type=Path, help='Project root for --scope project; defaults to current directory.')
    parser.add_argument('--status', action='store_true', help='Inspect file installations without writing.')
    args = parser.parse_args(argv)
    if args.project and args.scope != 'project':
        parser.error('--project requires --scope project')
    root = Path(__file__).resolve().parents[1]
    source = root / 'skills/rubric-studio'
    host = ALIASES.get(args.host, args.host)
    if host == 'chatgpt':
        print('chatgpt\tinstruction-only\tNo files installed.')
        print('For the HTML workspace, provide the complete Skill ZIP in a file-enabled conversation.')
        print('Four Markdown documents alone do not include the renderer or workspace assets.')
        print('Complete payload:')
        for name in FILES:
            print(source / name)
        print('This is document attachment, not a native ChatGPT installation. See docs/install/chatgpt.md.')
        return 0
    project = (args.project or Path.cwd()).expanduser().resolve()
    if args.scope == 'project' and not project.is_dir():
        parser.error(f'Project directory does not exist: {project}')
    hosts = [host] if host else (list(PROJECT_ROOTS) if args.status else ['claude'])
    try:
        version, hashes = source_info(source)
        commit = None
        if shutil.which('git'):
            result = subprocess.run(['git', '-C', str(root), 'rev-parse', '--verify', 'HEAD'],
                                    capture_output=True, text=True, check=False)
            if result.returncode == 0:
                commit = result.stdout.strip()
        for name in hosts:
            dest = destination(name, args.scope, project, Path.home())
            if args.status:
                state, receipt = inspect_install(dest)
                if state == 'managed':
                    state = 'current' if receipt['files'] == hashes else 'outdated'
                recorded = receipt['skill_version'] if receipt else '-'
                print(f'{name}\t{state}\t{recorded}\t{args.scope}\t{dest}')
            else:
                state, recorded = install(source, dest, name, args.scope, commit)
                print(f'{name}\t{state}\t{recorded}\t{args.scope}\t{dest}')
        if not args.status:
            print('File setup complete. Open a new agent session and confirm skill discovery and reference access.')
        return 0
    except (InstallError, OSError) as exc:
        print(f'Setup stopped: {exc}', file=sys.stderr)
        return 1


if __name__ == '__main__':
    raise SystemExit(main())
