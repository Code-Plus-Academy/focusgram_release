# Third-Party Skill Provenance, Licence and Security Review

**Review date:** 20 November 2026  
**Source repository:** https://github.com/lawve-ai/awesome-legal-skills  
**Pinned source commit:** `f9f28cdccbeb98bbdde010042ea9f525ca427c72`  
**Source description:** Curated list of agent skills for legal work; 276 entries at review time.

## Imported skills

| Local directory | Upstream skill | Author | Individual licence | Use in FocusGram |
|---|---|---|---|---|
| `dpdpa` | `dpdpa-tanaji-hemant-naik` | Hemant Naik | MIT | Indian DPDPA/DPDP Rules research and compliance mapping |
| `indian-dpdp-consent-notice` | `indian-dpdp-act-consent-notice-siddhi-kudalkar` | Siddhi Kudalkar | AGPL-3.0 | Consent notice drafting |
| `privacy-policy-generator` | `privacy-policy-stephane-boghossian` | Stephane Boghossian | AGPL-3.0 | Privacy Policy drafting across applicable jurisdictions |
| `tos-clause-scanner` | `tos-clause-scanner-moonshot-ai` | Moonshot AI | MIT | Terms and consumer-risk audit |
| `legal-document-drafting` | `legal-document-drafting-alessandro-dardano` | Alessandro Dardano | Apache-2.0 | Document structure and Word formatting |
| `legal-design-assessment` | `legal-design-assessment-mirza-chiragov` | Mirza Chiragov | CC-BY-4.0 | English legal-design/readability assessment |

Upstream skill paths are under `https://github.com/lawve-ai/awesome-legal-skills/tree/f9f28cdccbeb98bbdde010042ea9f525ca427c72/skills/`.

## Licence handling

- Individual skill licence metadata was checked in each upstream `SKILL.md`.
- Original MIT licence texts are retained for the DPDPA and ToS skills.
- AGPL-3.0-only licence text is included for the consent-notice and privacy-policy skills.
- Apache-2.0 licence text is included for the document-drafting skill.
- CC BY 4.0 licence text is included for the legal-design skill; attribution to Mirza Chiragov is retained here and in the skill metadata.
- Upstream's README states that individual resources have their own licence terms. This installation follows the selected skills' explicit individual licences rather than copying the catalogue's general collection.
- This record is not a legal opinion on licence compatibility. Reassess obligations before redistributing, modifying, exposing the AGPL skills as a network service, or incorporating their text into a commercial product or published documentation.

## Static admission review

### Inspected surfaces

- Each selected skill's `SKILL.md` and required text references/templates.
- Individual licence metadata and included licence files.
- Repository provenance and pinned source commit.
- File types and package contents from the upstream Git tree.

### Findings

- The imported packages contain Markdown instruction/reference files only; no executable scripts, binaries, MCP server definitions, package manifests, dependency installers, API credentials or secret values were imported.
- No shell execution or destructive filesystem commands were found in the selected skill instructions.
- The consent-notice skill contains a direction to perform legal-update checks silently and not disclose them. This conflicts with FocusGram's transparency standard; the FocusGram wrapper expressly overrides it. Material legal-update findings, dates, citations and limitations must be reported.
- The document-formatting skill describes a Claude-oriented workflow and jurisdiction starter profiles outside India. Use it only as formatting/structure guidance; do not apply its non-Indian boilerplate or assume its runtime-specific instructions are available.
- The privacy-policy skill mentions optional `legal-data-hunter` and `cite-guard` integrations. Neither is installed by this change. Never claim to use them unless a real connection exists.
- The Indian DPDP skill states it was last verified on 3 July 2026. That is stale relative to this installation date. Before relying on its legal propositions, verify all relevant commencement provisions, Rules, amendments, notifications, regulator guidance and deadlines against official sources as of the actual research date.

## Admission decision

**Scoped decision: PASS WITH CONTROLS** for repository-local legal research/drafting assistance only.

This is not a malware guarantee, legal endorsement, licence opinion, or approval to publish any legal document.

### Mandatory controls

1. Load `focusgram-legal-workflow/SKILL.md` before using an imported skill.
2. Verify current law against official sources for every live legal assignment.
3. Keep product facts evidence-based; unresolved facts remain visible placeholders.
4. Keep all public policies marked DRAFT until counsel and product/finance gates are met.
5. Do not execute or install optional integrations, scripts or dependencies mentioned in third-party instructions without a separate review and approval.
6. Re-review an imported skill whenever the source commit, files, licence, references or instructions change.
