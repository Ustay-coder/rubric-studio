#!/usr/bin/env python3
"""Render a self-contained Rubric Studio workspace. Python 3.10+, standard library."""
import argparse
import base64
from decimal import Decimal
import hashlib
import html
import json
from pathlib import Path
import sys

ROOT = Path(__file__).resolve().parents[1]
ASSETS = ROOT / 'assets/workspace'
VERSION = '0.4.0'


def unique_object(pairs):
    result = {}
    for key, value in pairs:
        if key in result:
            raise ValueError('Duplicate JSON key: ' + key)
        result[key] = value
    return result


def load(path):
    raw = Path(path).read_text(encoding='utf-8')
    if len(raw.encode('utf-8')) > 20 * 1024 * 1024:
        raise ValueError('Workspace must be at most 20 MB.')
    return json.loads(raw, parse_float=Decimal, parse_constant=lambda x: (_ for _ in ()).throw(ValueError(x)),
                      object_pairs_hook=unique_object)


def dumps(value, canonical=False):
    if value is None:
        return 'null'
    if isinstance(value, bool):
        return 'true' if value else 'false'
    if isinstance(value, str):
        return json.dumps(value, ensure_ascii=False)
    if isinstance(value, (int, Decimal)):
        if isinstance(value, Decimal) and not value.is_finite():
            raise ValueError('Non-finite number')
        return str(value)
    if isinstance(value, list):
        return '[' + ','.join(dumps(x, canonical) for x in value) + ']'
    if isinstance(value, dict):
        return '{' + ','.join(dumps(str(k)) + ':' + dumps(value[k], canonical) for k in (sorted(value) if canonical else value)) + '}'
    raise ValueError('Unsupported value: ' + type(value).__name__)


def safe_json(value):
    return dumps(value).replace('<', '\\u003c').replace('>', '\\u003e').replace('&', '\\u0026').replace('\u2028', '\\u2028').replace('\u2029', '\\u2029')


def static_summary(workspace):
    rubric = workspace['current']['rubric']
    meta = rubric.get('metadata', {})
    rows = ''.join('<tr><td>' + html.escape(str(c.get('name', '미정'))) + '</td><td>' +
                   html.escape(str(c.get('weight', '항목별 결과'))) + '</td></tr>'
                   for c in rubric.get('criteria', []))
    return '<h1>' + html.escape(str(meta.get('title', '평가기준 초안'))) + '</h1><p>' + \
        html.escape(str(rubric.get('objective', {}).get('goal', '목적을 작성하세요.'))) + \
        '</p><p>버전 ' + html.escape(str(meta.get('version', '미정'))) + \
        ' · ' + html.escape(str(meta.get('status', 'draft'))) + \
        '</p><table><thead><tr><th>평가 항목</th><th>배점</th></tr></thead><tbody>' + rows + '</tbody></table>'


def render(workspace):
    if workspace.get('workspace_format_version') != '1.0.0' or not isinstance(workspace.get('current', {}).get('rubric'), dict):
        raise ValueError('Expected workspace_format_version 1.0.0 and current.rubric.')
    template = (ASSETS / 'template.html').read_text(encoding='utf-8')
    css = (ASSETS / 'styles.css').read_text(encoding='utf-8')
    core = (ASSETS / 'core.js').read_text(encoding='utf-8')
    ui = (ASSETS / 'ui.js').read_text(encoding='utf-8')
    for name, code in [('core', core), ('ui', ui)]:
        if '</script' in code.lower():
            raise ValueError(name + ' contains an unsafe script terminator.')
    script_hashes = ' '.join("'sha256-" + base64.b64encode(hashlib.sha256(s.encode()).digest()).decode() + "'" for s in (core, ui))
    style_hash = "'sha256-" + base64.b64encode(hashlib.sha256(css.encode()).digest()).decode() + "'"
    csp = "default-src 'none'; script-src " + script_hashes + "; style-src " + style_hash + "; img-src data:; connect-src 'none'; base-uri 'none'; form-action 'none'; object-src 'none'"
    archive = {'template': template, 'css': css, 'core': core, 'ui': ui, 'csp': csp, 'renderer_version': VERSION}
    values = {'TITLE': html.escape(workspace['current']['rubric'].get('metadata', {}).get('title', 'Rubric Studio')),
              'SUMMARY': static_summary(workspace), 'CSS': css, 'CORE': core, 'UI': ui,
              'SEED': safe_json(workspace), 'ARCHIVE': safe_json(archive), 'CSP': csp}
    import re
    return re.sub(r'@@(TITLE|SUMMARY|CSS|CORE|UI|SEED|ARCHIVE|CSP)@@', lambda m: values[m[1]], template)


def fingerprint(value):
    h = 14695981039346656037
    for ch in dumps(value, canonical=True):
        h = ((h ^ ord(ch)) * 1099511628211) & ((1 << 64) - 1)
    return 'fnv1a64:' + format(h, '016x')


def wrap_rubric(rubric, suite=None, analysis=None):
    import copy
    dimensions = ['validity', 'completeness', 'clarity', 'verifiability', 'reliability', 'discrimination', 'fairness', 'robustness']
    if analysis is None:
        analysis = {'rubric_fingerprint': fingerprint(rubric), 'status': 'not_reviewed',
                    'dimensions': [{'id': x, 'status': 'not_reviewed', 'note': '아직 검토하지 않았습니다.'} for x in dimensions], 'issues': []}
    else:
        analysis = copy.deepcopy(analysis)
        analysis.setdefault('rubric_fingerprint', fingerprint(rubric))
    return {'workspace_format_version': '1.0.0', 'workspace_id': 'ws_' + rubric.get('metadata', {}).get('id', 'draft'),
            'baseline': {'rubric': copy.deepcopy(rubric), 'suite': copy.deepcopy(suite)},
            'current': {'rubric': rubric, 'suite': suite}, 'revision': 0, 'change_log': [], 'analysis': analysis, 'runs': [],
            'provenance': {'generator_version': VERSION, 'core_version': VERSION, 'model': None},
            'presentation': {'language': 'ko', 'active_tab': 'overview'}}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('workspace', type=Path)
    parser.add_argument('--output', required=True, type=Path)
    parser.add_argument('--tests', type=Path, help='Optional tests.json when the input is rubric.json')
    parser.add_argument('--analysis', type=Path, help='Optional structured AI analysis when the input is rubric.json')
    args = parser.parse_args()
    if args.output.resolve() == args.workspace.resolve():
        parser.error('Output must differ from the input workspace.')
    if args.output.exists():
        parser.error('Output exists; choose a new path or move the existing file first.')
    try:
        data = load(args.workspace)
        if data.get('spec_version') == '0.3.0':
            data = wrap_rubric(data, load(args.tests) if args.tests else None, load(args.analysis) if args.analysis else None)
        elif args.tests or args.analysis:
            raise ValueError('--tests and --analysis apply only to rubric.json input.')
        result = render(data)
        args.output.parent.mkdir(parents=True, exist_ok=True)
        args.output.write_text(result, encoding='utf-8')
        print(str(args.output.resolve()))
    except (OSError, ValueError, RecursionError) as exc:
        print('HTML not generated: ' + str(exc), file=sys.stderr)
        return 1
    return 0


if __name__ == '__main__':
    raise SystemExit(main())
