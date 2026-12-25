# Jellykit parity planning inventory

## Scope and result

This directory contains a **preliminary planning inventory**, not a claim that a Jellykit tool is absent or that parity has been fully proven. The 12 input arrays contain 701 category rows and 552 unique source URLs. This reconciliation keeps all category memberships and category-specific descriptions while emitting one entry per URL in `unique-inventory.json`.

- Category rows: **701**
- Unique URLs: **552**
- Duplicate rows removed from the unique view: **149**
- URLs with contradictory category-level statuses: **29**
- Reconciled statuses: **76 verified_equivalent**, **106 partial**, **31 candidate_unverified**, **339 missing_or_uncertain**

The category arrays remain the source observations. The unique inventory adds `categories`, `source_descriptions`, `category_observations`, `status_conflict`, consolidated `bmo_ids`, and implementation evidence paths so that deduplication does not erase provenance. Descriptions are deliberately retained per category because the same URL can be described differently in different arrays.

## Method

1. Read the 12 JSON arrays under this directory without changing their category membership.
2. Deduplicate by exact `source_url` (not by title, slug, or inferred function).
3. Preserve every source name, description, status, BMO ID, and rationale under `category_observations`.
4. Reconcile contradictory statuses by retaining the strongest grounded observation in this order: `verified_equivalent` > `partial` > `candidate_unverified` > `missing_or_uncertain`. Contradictions remain visible through `status_conflict` and the preserved observations.
5. Search the implementation snapshot under `client/src` for referenced BMO IDs and record matching relative paths as reviewable evidence. An ID or name similarity alone is not treated as functional proof.
6. Apply a small set of direct source-review corrections where the preliminary rows were stale. In particular, `https://jellykit.site/tools/images-to-pdf/` is **partial**, not missing: `components/pdf-toolkit.tsx` defines the Images to PDF mode, accepts `multiple` images, loops over `imageFiles`, creates one page per image, and downloads `bmo-images.pdf` (`pdf-toolkit.tsx:97-102, 187-208, 289-296`). The same source review corrects stale missing rows for multi-PDF merge (`pdf-toolkit.tsx:116-150`) and selected/all-page rotation (`pdf-toolkit.tsx:174-185`). Merge remains partial because the implementation rejects PDFs with interactive form fields.

## Status and absence caveats

- `verified_equivalent` means the inspected snapshot shows the core operation, not identical UX, formats, limits, error handling, performance, or every source claim.
- `partial` means a concrete related implementation exists but the source description is broader or has material limitations.
- `candidate_unverified` means a similarity is a review lead only; it is not evidence of parity.
- `missing_or_uncertain` means no sufficiently grounded match was established in the inspected paths. It is **not** proof that the capability does not exist elsewhere.
- `absence_assessment` is `not_established` for uncertain/candidate entries; this inventory intentionally promotes no row to an `established_missing` claim from a source snapshot alone. The inventory is therefore conservative about absence.
- Statuses describe the source description in that category. They should not be read as a single universal specification when category descriptions differ.

The implementation evidence is a historical snapshot **before ZIP addition**; the tool statuses and counts do not reflect later work. Regenerating the JSON refreshes matching paths but does not re-evaluate the category observations. The review did not run a full browser/device matrix or exhaustive functional tests and does not establish production parity. This is a planning aid for follow-up verification.

## Files

- `unique-inventory.json` — the 552-entry deduplicated inventory.
- `business.json`, `data.json`, `design.json`, `developer.json`, `files.json`, `images.json`, `media.json`, `pdf.json`, `security.json`, `social.json`, `text.json`, `utilities.json` — preliminary category observations.
- `build_unique_inventory.py` — reproducible reconciliation script; it does not modify client source.
