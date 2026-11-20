# FocusGram Agent Skills

This folder contains repository-scoped Agent Skills for FocusGram legal research and drafting.

## Entry point

Start with `focusgram-legal-workflow/SKILL.md`. It contains the FocusGram-specific fact-integrity, jurisdiction, verification, approval and workflow rules.

## Installed specialist skills

| Skill | Primary use | Upstream licence |
|---|---|---|
| `dpdpa` | Indian DPDP Act and Rules compliance research | MIT |
| `indian-dpdp-consent-notice` | India DPDP consent-notice drafting | AGPL-3.0-only |
| `privacy-policy-generator` | Jurisdiction-first privacy-policy drafting | AGPL-3.0-only |
| `tos-clause-scanner` | Consumer-risk review of ToS and privacy policies | MIT |
| `legal-document-drafting` | Legal-document structure and DOCX formatting | Apache-2.0 |
| `legal-design-assessment` | Legal readability and document-design assessment | CC-BY-4.0 |

Each third-party skill retains its original `SKILL.md` and required text references. Applicable licence texts are included in each skill folder. The Legal Design Assessment attribution is recorded in `THIRD_PARTY_SKILLS.md`.

## Installation scope

The source repository `lawve-ai/awesome-legal-skills` is a catalogue of 276 skills and has a repository-level CC BY-NC-ND licence notice. This installation does **not** copy that catalogue or its unrelated contents. Only the selected skills with explicit individual licence metadata were imported, with their own licence terms and attribution preserved.

## Maintenance

- Source snapshot: `f9f28cdccbeb98bbdde010042ea9f525ca427c72`.
- Retrieved: 20 November 2026.
- Re-review contents, references, licence and provenance before updating from upstream.
- Never update a skill automatically from a floating `main` branch.
- A skill update does not itself verify that its legal information is current.
- Do not install optional tools, MCP servers, scripts or dependencies merely because a skill mentions them.

See `THIRD_PARTY_SKILLS.md` for provenance, licence and installation review.
