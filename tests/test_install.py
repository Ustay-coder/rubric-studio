"""Filesystem behavior tests; no AI accounts, home-directory writes, or network."""
import contextlib
import importlib.util
import io
import json
from pathlib import Path
import shutil
import subprocess
import sys
import tempfile
import unittest
from unittest.mock import patch

ROOT = Path(__file__).resolve().parents[1]
spec = importlib.util.spec_from_file_location('rubric_install', ROOT / 'scripts/install.py')
installer = importlib.util.module_from_spec(spec)
spec.loader.exec_module(installer)


class InstallTests(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory(prefix='rubric-studio-test-')
        self.addCleanup(self.temp.cleanup)
        self.base = Path(self.temp.name)
        self.source = self.base / 'source'
        self.project = self.base / 'project with spaces'
        self.project.mkdir()
        for name in installer.FILES:
            target = self.source / name
            target.parent.mkdir(parents=True, exist_ok=True)
            shutil.copyfile(ROOT / 'skills/rubric-studio' / name, target)
        self.dest = installer.destination('claude', 'project', self.project, self.base / 'test-user')

    def add(self):
        return installer.install(self.source, self.dest, 'claude', 'project')

    def test_six_project_hosts_through_cli(self):
        for host in installer.PROJECT_ROOTS:
            with self.subTest(host=host):
                project = self.base / host
                project.mkdir()
                result = subprocess.run([sys.executable, str(ROOT / 'scripts/install.py'),
                                         '--host', host, '--scope', 'project', '--project', str(project)],
                                        capture_output=True, text=True)
                self.assertEqual(result.returncode, 0, result.stderr)
                dest = installer.destination(host, 'project', project, self.base / 'unused')
                for name in installer.FILES:
                    self.assertEqual((dest / name).read_bytes(), (self.source / name).read_bytes())
                status, _ = installer.inspect_install(dest)
                self.assertEqual(status, 'managed')

    def test_user_paths_without_changing_home(self):
        fake_user = self.base / 'chosen-user'
        for host, suffix in installer.USER_ROOTS.items():
            self.assertEqual(installer.destination(host, 'user', self.project, fake_user),
                             fake_user / suffix / 'rubric-studio')

    def test_default_only_claude_and_path_with_spaces(self):
        result = subprocess.run([str(ROOT / 'setup'), '--scope', 'project', '--project', str(self.project)],
                                cwd=self.base, capture_output=True, text=True)
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertTrue((self.dest / 'SKILL.md').is_file())
        self.assertFalse((self.project / '.agents').exists())
        self.assertFalse((self.project / '.cursor').exists())

    def test_idempotent(self):
        self.assertEqual(self.add()[0], 'installed')
        before = (self.dest / installer.RECEIPT).read_bytes()
        self.assertEqual(self.add()[0], 'unchanged')
        self.assertEqual((self.dest / installer.RECEIPT).read_bytes(), before)

    def test_update_clean_managed_copy(self):
        self.add()
        path = self.source / 'SKILL.md'
        path.write_text(path.read_text().replace('version: "0.4.0"', 'version: "0.4.1"'))
        self.assertEqual(self.add(), ('updated', '0.4.1'))
        self.assertEqual((self.dest / 'SKILL.md').read_bytes(), path.read_bytes())

    def test_modified_content_preserved(self):
        self.add()
        path = self.dest / 'SKILL.md'
        path.write_text('my local edit')
        with self.assertRaises(installer.InstallError):
            self.add()
        self.assertEqual(path.read_text(), 'my local edit')

    def test_unmanaged_content_preserved(self):
        self.dest.mkdir(parents=True)
        (self.dest / 'notes.txt').write_text('my notes')
        with self.assertRaises(installer.InstallError):
            self.add()
        self.assertEqual((self.dest / 'notes.txt').read_text(), 'my notes')

    def test_extra_empty_directory_preserved(self):
        self.add()
        (self.dest / 'my-empty-folder').mkdir()
        with self.assertRaises(installer.InstallError):
            self.add()
        self.assertTrue((self.dest / 'my-empty-folder').is_dir())

    def test_invalid_receipt_preserved(self):
        for value in ['broken JSON', '[]', '{"installer":"something-else"}']:
            with self.subTest(value=value):
                if self.dest.exists():
                    shutil.rmtree(self.dest)
                self.add()
                (self.dest / installer.RECEIPT).write_text(value)
                with self.assertRaises(installer.InstallError):
                    self.add()
                self.assertEqual((self.dest / installer.RECEIPT).read_text(), value)

    def test_symlink_destination_preserved(self):
        real = self.base / 'user-content'
        real.mkdir()
        (real / 'notes').write_text('keep')
        self.dest.parent.mkdir(parents=True)
        self.dest.symlink_to(real, target_is_directory=True)
        with self.assertRaises(installer.InstallError):
            self.add()
        self.assertTrue(self.dest.is_symlink())
        self.assertEqual((real / 'notes').read_text(), 'keep')

    def test_missing_source_creates_no_destination(self):
        (self.source / 'references/specification.md').unlink()
        with self.assertRaises(installer.InstallError):
            self.add()
        self.assertFalse(self.dest.exists())

    def test_source_cannot_be_destination(self):
        before = (self.source / 'SKILL.md').read_bytes()
        with self.assertRaises(installer.InstallError):
            installer.install(self.source, self.source, 'claude', 'project')
        self.assertEqual((self.source / 'SKILL.md').read_bytes(), before)

    def test_update_failure_restores_previous_copy(self):
        self.add()
        receipt = (self.dest / installer.RECEIPT).read_bytes()
        original = (self.dest / 'SKILL.md').read_bytes()
        path = self.source / 'SKILL.md'
        path.write_text(path.read_text() + '\nnew content\n')
        replace = installer.os.replace
        def fail_stage(source, dest):
            if Path(source).name.startswith('.rubric-studio-stage-'):
                raise OSError('injected replacement failure')
            return replace(source, dest)
        with patch.object(installer.os, 'replace', side_effect=fail_stage):
            with self.assertRaises(OSError):
                self.add()
        self.assertEqual((self.dest / 'SKILL.md').read_bytes(), original)
        self.assertEqual((self.dest / installer.RECEIPT).read_bytes(), receipt)

    def test_concurrent_edit_preserved(self):
        self.add()
        path = self.source / 'SKILL.md'
        path.write_text(path.read_text() + '\nnew content\n')
        copy = installer.shutil.copyfile
        def edit_during_copy(source, dest):
            result = copy(source, dest)
            (self.dest / 'SKILL.md').write_text('concurrent local edit')
            return result
        with patch.object(installer.shutil, 'copyfile', side_effect=edit_during_copy):
            with self.assertRaises(installer.InstallError):
                self.add()
        self.assertEqual((self.dest / 'SKILL.md').read_text(), 'concurrent local edit')

    def test_status_does_not_create_installation(self):
        with contextlib.redirect_stdout(io.StringIO()):
            self.assertEqual(installer.main(['--status', '--scope', 'project', '--project', str(self.project)]), 0)
        self.assertEqual(list(self.project.iterdir()), [])

    def test_chatgpt_is_instruction_only(self):
        output = io.StringIO()
        with contextlib.redirect_stdout(output):
            self.assertEqual(installer.main(['--host', 'chatgpt', '--scope', 'project', '--project', str(self.project)]), 0)
        self.assertIn('No files installed', output.getvalue())
        self.assertIn('not a native ChatGPT installation', output.getvalue())
        self.assertEqual(list(self.project.iterdir()), [])


    def legacy(self):
        self.dest.mkdir(parents=True)
        for name in installer.LEGACY_FILES:
            target = self.dest / name
            target.parent.mkdir(parents=True, exist_ok=True)
            target.write_bytes((self.source / name).read_bytes())
        p = self.dest / 'SKILL.md'
        p.write_text(p.read_text().replace('version: "0.4.0"', 'version: "0.3.0"'))
        receipt = {'installer': 'rubric-studio-setup', 'format': 1, 'skill_version': '0.3.0',
                   'files': {name: installer.digest(self.dest / name) for name in installer.LEGACY_FILES}}
        (self.dest / installer.RECEIPT).write_text(json.dumps(receipt))

    def test_legacy_payload_upgrade(self):
        self.legacy()
        self.assertEqual(installer.inspect_install(self.dest)[0], 'managed')
        self.assertEqual(self.add(), ('updated', '0.4.0'))
        for name in installer.FILES:
            self.assertTrue((self.dest / name).is_file())

    def test_modified_legacy_is_preserved(self):
        self.legacy()
        (self.dest / 'SKILL.md').write_text('local edit')
        with self.assertRaises(installer.InstallError):
            self.add()
        self.assertEqual((self.dest / 'SKILL.md').read_text(), 'local edit')

    def test_symlinked_asset_parent_is_rejected(self):
        real = self.base / 'real-assets'
        shutil.move(str(self.source / 'assets'), real)
        (self.source / 'assets').symlink_to(real, target_is_directory=True)
        with self.assertRaises(installer.InstallError):
            self.add()
        self.assertFalse(self.dest.exists())

    def test_missing_workspace_asset_aborts(self):
        (self.source / 'assets/workspace/core.js').unlink()
        with self.assertRaises(installer.InstallError):
            self.add()
        self.assertFalse(self.dest.exists())

    def test_untrusted_receipt_path_is_rejected(self):
        self.legacy()
        p = self.dest / installer.RECEIPT
        receipt = json.loads(p.read_text())
        receipt['files']['../../outside'] = 'a' * 64
        p.write_text(json.dumps(receipt))
        with self.assertRaises(installer.InstallError):
            self.add()


if __name__ == '__main__':
    unittest.main()
