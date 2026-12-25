import collections
import glob
import json
import os
import re
from pathlib import Path

PARITY = Path(__file__).resolve().parent
SRC = PARITY.parent.parent / 'client' / 'src'
OUT = PARITY / 'unique-inventory.json'

STATUS_RANK = {
    'missing_or_uncertain': 1,
    'candidate_unverified': 2,
    'partial': 3,
    'verified_equivalent': 4,
}

# Direct source review overrides for stale preliminary observations.
OVERRIDES = {
    'https://jellykit.site/tools/images-to-pdf/': {
        'status': 'partial',
        'bmo_ids': ['pdf-toolkit'],
        'rationale': ('Direct evidence in client/src/components/pdf-toolkit.tsx: the Images to PDF mode '
                      'accepts multiple image files and convertImages creates one PDF page per image. '
                      'This is concrete parity for the core operation, but the shared toolkit and browser '
                      'format handling do not establish every source-level detail.'),
        'evidence_paths': ['components/pdf-toolkit.tsx:97-102', 'components/pdf-toolkit.tsx:187-208', 'components/pdf-toolkit.tsx:289-296'],
    },
    'https://jellykit.site/tools/pdf-merge/': {
        'status': 'partial',
        'bmo_ids': ['pdf-toolkit'],
        'rationale': ('Direct evidence in client/src/components/pdf-toolkit.tsx: the Merge mode accepts '
                      'multiple PDFs, lets the user reorder them, and copies their pages into one PDF. '
                      'It rejects PDFs with interactive form fields, so conservative status is partial.'),
        'evidence_paths': ['components/pdf-toolkit.tsx:87-89', 'components/pdf-toolkit.tsx:116-150', 'components/pdf-toolkit.tsx:232-247'],
    },
    'https://jellykit.site/tools/pdf-rotate/': {
        'status': 'verified_equivalent',
        'bmo_ids': ['pdf-toolkit'],
        'rationale': ('Direct evidence in client/src/components/pdf-toolkit.tsx: the Rotate mode accepts '
                      'all or selected pages and applies 90, 180, or 270 degree rotation.'),
        'evidence_paths': ['components/pdf-toolkit.tsx:87-93', 'components/pdf-toolkit.tsx:174-185', 'components/pdf-toolkit.tsx:270-287'],
    },
}

rows_by_url = collections.defaultdict(list)
category_counts = {}
for path in sorted(PARITY.glob('*.json')):
    if path.name == OUT.name:
        continue
    data = json.loads(path.read_text(encoding='utf-8'))
    category = path.stem
    category_counts[category] = len(data)
    for row in data:
        item = dict(row)
        item['_category'] = category
        rows_by_url[item['source_url']].append(item)

# Locate implementation files for IDs, without treating a name match as proof.
def paths_for_ids(ids):
    paths = set()
    for bmo_id in ids:
        needle = re.compile(re.escape(bmo_id), re.I)
        for p in SRC.rglob('*'):
            if p.is_file() and p.suffix in {'.ts', '.tsx', '.json'}:
                try:
                    text = p.read_text(encoding='utf-8', errors='ignore')
                except OSError:
                    continue
                if needle.search(text):
                    paths.add(str(p.relative_to(SRC)))
    return sorted(paths)

inventory = []
for url in sorted(rows_by_url):
    observations = rows_by_url[url]
    statuses = [r.get('status', 'missing_or_uncertain') for r in observations]
    ids = sorted({x for r in observations for x in r.get('bmo_ids', [])})
    strongest = max(observations, key=lambda r: STATUS_RANK.get(r.get('status'), 0))
    status = strongest.get('status', 'missing_or_uncertain')
    rationale = strongest.get('rationale', '')
    evidence_paths = paths_for_ids(ids)
    override = OVERRIDES.get(url)
    if override:
        status = override['status']
        ids = sorted(set(ids) | set(override['bmo_ids']))
        rationale = override['rationale']
        evidence_paths = sorted(set(evidence_paths) | set(override['evidence_paths']))

    # This is intentionally not a claim of proven absence. No row is promoted to
    # established_missing from a source-code snapshot alone.
    absence_assessment = 'not_established'
    if status not in {'missing_or_uncertain', 'candidate_unverified'}:
        absence_assessment = 'not_applicable'

    categories = sorted({r['_category'] for r in observations})
    inventory.append({
        'source_url': url,
        'source_name': strongest.get('source_name', ''),
        'categories': categories,
        'source_descriptions': [
            {
                'category': r['_category'],
                'source_name': r.get('source_name', ''),
                'description': r.get('source_description', ''),
            }
            for r in sorted(observations, key=lambda x: x['_category'])
        ],
        'status': status,
        'absence_assessment': absence_assessment,
        'bmo_ids': ids,
        'implementation_evidence_paths': evidence_paths,
        'reconciled_rationale': rationale,
        'status_conflict': len(set(statuses)) > 1,
        'category_observations': [
            {
                'category': r['_category'],
                'status': r.get('status', 'missing_or_uncertain'),
                'bmo_ids': r.get('bmo_ids', []),
                'rationale': r.get('rationale', ''),
            }
            for r in sorted(observations, key=lambda x: x['_category'])
        ],
    })

OUT.write_text(json.dumps(inventory, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')

reconciled = collections.Counter(r['status'] for r in inventory)
conflicts = sum(r['status_conflict'] for r in inventory)
print(json.dumps({
    'category_counts': category_counts,
    'category_rows': sum(category_counts.values()),
    'unique_urls': len(inventory),
    'duplicate_rows': sum(category_counts.values()) - len(inventory),
    'status_conflicts': conflicts,
    'reconciled_statuses': reconciled,
    'output': str(OUT),
}, ensure_ascii=False, sort_keys=True))
