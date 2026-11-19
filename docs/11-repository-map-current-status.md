# Repository Map and Delivery Snapshot

**Snapshot date:** 19 November 2026. Open PR states below are the GitHub inventory observed during this documentation task and may change after this date.

## Repositories

| Repository | Responsibility | Default branch |
|---|---|---|
| [Back-end](https://github.com/Code-Plus-Academy/Back-end) | Node.js/Apollo backend, data access, APIs and server modules | main |
| [Front-end](https://github.com/Code-Plus-Academy/Front-end) | Next.js web client | main |
| [Mobile](https://github.com/Code-Plus-Academy/Mobile) | Flutter Android/mobile client | main |
| [focusgram-feature-processor](https://github.com/Code-Plus-Academy/focusgram-feature-processor) | recommendation/feature processing workload | main |
| [focusgram_story_kit](https://github.com/atharvakapse831/focusgram_story_kit) | reusable Flutter story engine/library | main |
| [focusgram_release](https://github.com/Code-Plus-Academy/focusgram_release) | this cross-platform product knowledge base | main |

## Existing module documentation to preserve

### Back-end

- docs/PLAN.md
- docs/SPEC.md
- docs/AGENT_INSTRUCTIONS.md
- docs/RECON-FINDINGS.md
- docs/STATUS.md
- docs/project-showcase-capacity-baseline.md
- docs/project-showcase-load-test-report.md
- docs/project-showcase-security-release-readiness.md
- docs/project-showcase-wiring-map.md

The first group includes a Comments-system implementation plan/spec and should not be treated as the complete FocusGram platform specification. The Project Showcase files remain module-level evidence and should continue to be maintained in the backend repository.

### Mobile

- docs/CHAT_MEDIA_PIPELINE_AUDIT_AND_ACCEPTANCE.md
- docs/FOCUSGRAM_STARTUP_SPLASH_IMPLEMENTATION.md
- docs/ci-conflict-resolution-92.md
- docs/graphql_auth_contract.md
- docs/01-RESEARCH-AND-AUDIT.md
- docs/02-ARCHITECTURE-AND-IMPLEMENTATION.md
- docs/03-ACCEPTANCE-AND-VERIFICATION.md

Keep these module specifications in the owning repo and link to them from future cross-platform docs where relevant.

### Front-end

The current README describes the Next.js frontend deployment approach. The docs directory was not present on main at the time of inspection; feature specifications are currently in PR descriptions and project-specific files. Add shared web behaviour docs when the relevant PRs merge.

## Open PR inventory observed

### Back-end

- [#60 — SPEC.md v3.1 reconstruction / ratification](https://github.com/Code-Plus-Academy/Back-end/pull/60)
- [#62 — Comments Phase 8 contract and acceptance test suite](https://github.com/Code-Plus-Academy/Back-end/pull/62)
- [#64 — Consent-aware creator telemetry hardening](https://github.com/Code-Plus-Academy/Back-end/pull/64) — draft
- [#65 — Notes Arena taxonomy search, suggestions, pending-verification publishing and moderation](https://github.com/Code-Plus-Academy/Back-end/pull/65)

### Front-end

- [#32 — Project Showcase web UI](https://github.com/Code-Plus-Academy/Front-end/pull/32)
- [#33 — Project Showcase connection, repository picker and management UI](https://github.com/Code-Plus-Academy/Front-end/pull/33)
- [#34 — Search page Projects tab](https://github.com/Code-Plus-Academy/Front-end/pull/34)
- [#35 — Profile posts viewer and published post editor](https://github.com/Code-Plus-Academy/Front-end/pull/35)
- [#36 — FocusGram Android download page](https://github.com/Code-Plus-Academy/Front-end/pull/36)

### Mobile

- [#112 — Creator telemetry consent safety](https://github.com/Code-Plus-Academy/Mobile/pull/112) — draft
- [#116 — Keep FocusGram splash visible during Android startup handoff](https://github.com/Code-Plus-Academy/Mobile/pull/116)
- [#117 — Notes Arena taxonomy selector UX and pending-suggestion publishing](https://github.com/Code-Plus-Academy/Mobile/pull/117)

These are links and status snapshots, not endorsements that the PRs have passed review or CI. Inspect each PR's latest checks, comments, commits and merge state before implementation planning.

## Known current workstreams

- Notes Arena: backend taxonomy/suggestions/moderation work in Back-end #65 and mobile selector UX in Mobile #117.
- Creator telemetry: consent-aware backend and Flutter changes in Back-end #64 and Mobile #112.
- Project Showcase: web work in Front-end #32–34 and backend dependencies documented in the Back-end repo.
- Profile posts/editor: Front-end #35.
- Android startup/splash: Mobile #116.
- Messaging/media: retain the Mobile chat/media audit as the module-level baseline; current reported issues include sender-name notification headers, timely send/receive, attachment rendering and progress/retry behaviour.
- Monetization/FOCUS: this repository now defines the shared target architecture and M1–M12 plan. Do not infer that the ledger, reward engine or payout stack is already implemented.

## Change ownership

A cross-repo feature must identify its owning backend contract, web/mobile consumers, deployment order, compatibility window, observability and acceptance evidence. Keep implementation changes in the code repository; keep shared product decisions and legal/product release gates here.
