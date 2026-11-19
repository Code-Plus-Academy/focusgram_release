# FocusGram Decision Register

**Snapshot:** 19 November 2026  
This register captures decisions recoverable from the available project context. It is not a reconstructed transcript of every historical decision. When the exact prior wording or scope is unavailable, the item is marked pending or needs confirmation.

## Product and experience

| ID | Decision | Status |
|---|---|---|
| P-01 | FocusGram's purpose is to help people achieve personal goals and improve their lives. | APPROVED |
| P-02 | Personalized discovery plus dedicated product sections; expand across human development gradually. | APPROVED |
| P-03 | Core sections include Feed, Explore, Notes Arena, Articles, Network/DM, Profile, Project Showcase and Studio. | APPROVED |
| P-04 | Use Clap instead of Like across the product. | APPROVED |
| P-05 | Save destination varies by content type: playlist, collection or study pack. | APPROVED |
| P-06 | Premium, modern and restrained visual style with the recorded purple palette. | APPROVED |

## Architecture and event contract

| ID | Decision | Status |
|---|---|---|
| A-01 | Use GraphQL-first batch ingestion for initial Flutter activity events. | APPROVED |
| A-02 | Organize the event taxonomy by domain. | APPROVED |
| A-03 | Use a shared event envelope with domain-specific payload. | APPROVED |
| A-04 | Final delivery/retry reliability strategy. Options discussed: at-most-once, at-least-once with idempotency, exactly-once claim, or hybrid. Recommendation is durable client outbox + at-least-once delivery + server idempotency + transactional persistence + reconciliation. | PENDING — PRODUCT OWNER |
| A-05 | Keep GraphQL resolvers fast; asynchronous workers handle expensive processing. | APPROVED ARCHITECTURAL DIRECTION |
| A-06 | Start with modular backend boundaries rather than premature microservices. | RECOMMENDED |

## Monetization and FOCUS

| ID | Decision | Status |
|---|---|---|
| M-01 | Maintain separate Activity Rewards and Creator Earnings sub-ledgers. | APPROVED |
| M-02 | Feed eligible creator ad revenue allocation: 60% creator / 40% platform. | RECORDED BUSINESS DECISION — VERIFY BEFORE LAUNCH |
| M-03 | Explorer ad revenue allocation: 100% platform. | RECORDED BUSINESS DECISION — VERIFY BEFORE LAUNCH |
| M-04 | Creator eligibility uses a hybrid model with quality and anti-fraud signals. | APPROVED DIRECTION |
| M-05 | AI-assisted adaptive qualified-view assessment with versioned format-specific signals. | APPROVED DIRECTION |
| M-06 | Working threshold of 2,000 qualified views at content and creator-account scope. | RECORDED — FINAL RULE DETAIL PENDING |
| M-07 | FOCUS is credited to an account before any later conversion or payout stage. | APPROVED PHASE 1 BOUNDARY |
| M-08 | 1 FOCUS = ₹1 was discussed as an intended denomination. | DESIGN INTENTION ONLY — LEGAL/FINANCE REVIEW REQUIRED |
| M-09 | Activity Rewards must not pay for ordinary ad impressions or clicks. | APPROVED |
| M-10 | FOCUS-to-FOCS, Polygon, MPC wallet, redemption and payouts are later-phase scope. | APPROVED SCOPE SEPARATION |
| M-11 | ₹500 payout threshold and 10th–15th monthly payout window were discussed. | FUTURE CONCEPT — NOT ENABLED |
| M-12 | Initial ad frequency guardrails: Feed after about 3 posts with at least 90 seconds between; Explore after about 5 interactions; server-controlled adaptive behaviour. | RECORDED DEFAULTS — VALIDATE BEFORE RELEASE |

## Legal and finance gates

| ID | Decision | Status |
|---|---|---|
| L-01 | Use a hybrid internal/external specialist review model for legal, CA, verification, audit and compliance work. | RECORDED DIRECTION |
| L-02 | Legal approval is a gate before redemption, wallet, token transfer and payout operations. | APPROVED GATE |
| L-03 | Public Privacy Policy, Terms, Help/Support and related policies must be separately drafted, researched and reviewed. | APPROVED WORKSTREAM |
| L-04 | Final operating entity, jurisdiction, public contacts, minimum age and legal classification must be confirmed. | PENDING |

## Delivery and operations

| ID | Decision | Status |
|---|---|---|
| O-01 | Use an integrated admin control centre for monetization, FOCUS, FOCS, wallets, payouts, KYC, fraud, compliance and analytics. | RECORDED DIRECTION |
| O-02 | Apply RBAC, audit logs and maker-checker to privileged financial/admin actions. | RECORDED DIRECTION |
| O-03 | Use enterprise-grade testing, independent review/audit and staged rollout for financial/token capabilities. | RECORDED DIRECTION |
| O-04 | Current FOCUS phase ends at generation and storage in the user account. | APPROVED CURRENT SCOPE |

## Questions that must be closed before build/release

1. M1 Decision 4: delivery/retry model for activity event batches.
2. Event catalogue: exact event names, required fields, allowed rates and retention.
3. Qualified activity: final format-specific thresholds, trusted signals and exclusions.
4. Fraud: risk reason codes, holds, review queue, appeal and reversal rules.
5. FOCUS formula: rates, caps, rounding, daily/weekly limits and configuration ownership.
6. Accounting: reserve definition, liability treatment, reconciliation frequency and adjustment permissions.
7. Legal: FOCUS classification and any representation of INR denomination or redemption.
8. Advertising: provider policies, ILRD availability, consent, attribution and retroactive eligibility.
9. Support: response targets, escalation owners and public contact details.
10. Product: final public tagline, supported age/geographies and rollout scope.
