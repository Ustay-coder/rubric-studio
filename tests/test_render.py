"""Renderer and packaging invariants; no model or network access."""
import importlib.util
import json
from pathlib import Path
import re
import subprocess
import sys
import tempfile
import unittest

ROOT = Path(__file__).resolve().parents[1]
spec = importlib.util.spec_from_file_location('render_workspace_tests', ROOT / 'skills/rubric-studio/scripts/render_workspace.py')
render = importlib.util.module_from_spec(spec)
sys.dont_write_bytecode = True
spec.loader.exec_module(render)


class RendererTests(unittest.TestCase):
    def setUp(self):
        self.rubric = render.load(ROOT / 'examples/household-travel/rubric.json')

    def test_rubric_wrap_is_self_contained_and_uses_pending_analysis(self):
        w = render.wrap_rubric(self.rubric)
        page = render.render(w)
        self.assertEqual(w['analysis']['status'], 'not_reviewed')
        self.assertIn('RubricStudioCore', page)
        self.assertIn('workspace-seed', page)
        self.assertNotRegex(page, r'<(?:script|link)[^>]+(?:src|href)=')

    def test_decimal_tokens_are_not_coerced_to_float(self):
        from decimal import Decimal
        raw = {'value': Decimal('0.100000000000000000000001')}
        self.assertIn('0.100000000000000000000001', render.dumps(raw))

    def test_duplicate_keys_and_nonfinite_are_rejected(self):
        with tempfile.TemporaryDirectory() as directory:
            path = Path(directory) / 'input.json'
            for value in ['{"a":1,"a":2}', '{"a":NaN}']:
                path.write_text(value)
                with self.assertRaises(ValueError):
                    render.load(path)

    def test_user_html_and_script_terminators_stay_data(self):
        self.rubric['metadata']['title'] = '<img src=x onerror=alert(1)>'
        self.rubric['criteria'][0]['definition'] = '</script><script>alert(1)</script>'
        page = render.render(render.wrap_rubric(self.rubric))
        seed = re.search(r'<script id="workspace-seed" type="application/json">(.*?)</script>', page, re.S)[1]
        self.assertNotIn('<', seed)
        restored = json.loads(seed)
        self.assertEqual(restored['current']['rubric']['criteria'][0]['definition'], self.rubric['criteria'][0]['definition'])
        self.assertIn('&lt;img', page)
        self.assertIn("connect-src 'none'", page)
        self.assertNotIn('@@SEED@@', page.split('<script id="workspace-seed"')[0])

    def test_existing_output_is_preserved(self):
        with tempfile.TemporaryDirectory() as directory:
            output = Path(directory) / 'existing.html'
            output.write_text('my report')
            result = subprocess.run([sys.executable, str(ROOT / 'skills/rubric-studio/scripts/render_workspace.py'),
                                     str(ROOT / 'examples/household-travel/rubric.json'), '--output', str(output)], capture_output=True)
            self.assertNotEqual(result.returncode, 0)
            self.assertEqual(output.read_text(), 'my report')

    def test_cli_accepts_rubric_and_tests_without_node(self):
        with tempfile.TemporaryDirectory() as directory:
            output = Path(directory) / 'workspace.html'
            result = subprocess.run([sys.executable, str(ROOT / 'skills/rubric-studio/scripts/render_workspace.py'),
                                     str(ROOT / 'examples/household-travel/rubric.json'),
                                     '--tests', str(ROOT / 'examples/household-travel/tests.json'), '--output', str(output)], capture_output=True)
            self.assertEqual(result.returncode, 0, result.stderr)
            self.assertIn('네 친구의 여행 숙소 선택 기준', output.read_text())

    def test_incomplete_draft_is_exported_without_asserting_validity(self):
        del self.rubric['criteria'][0]['missing_policy']
        page = render.render(render.wrap_rubric(self.rubric))
        self.assertIn('workspace-seed', page)
        self.assertNotIn('검증 완료', page)


if __name__ == '__main__':
    unittest.main()
