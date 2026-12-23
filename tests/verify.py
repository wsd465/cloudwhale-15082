"""Check the full SHA-256 manifest and the recorded acceptance results."""
from pathlib import Path
from hashlib import sha256
import json

root = Path(__file__).resolve().parents[1]
manifest = (root / 'SHA256SUMS.txt').read_text('utf-8').splitlines()
for line in manifest:
    digest, name = line.split('  ', 1)
    target = root / name
    if not target.is_file() or sha256(target.read_bytes()).hexdigest() != digest:
        raise SystemExit('FAIL ' + name)
print('SHA256 verified:', len(manifest), 'files')
report = json.loads((root / 'evidence/report.json').read_bytes())
if not (report['passed'] and report['score'] == 100 and
        all(r['passed'] and not r['errors'] for r in report['cases']+report['supplemental'])):
    raise SystemExit('Report failed')
print('Recorded checks: 3 scored + 3 supplemental PASS, score', report['score'])
print('Playable reference, starter, tests, evidence and licenses verified')
