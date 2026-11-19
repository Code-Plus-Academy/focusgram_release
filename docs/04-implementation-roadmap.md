# Implementation Roadmap and Graph-Layer Milestones

## Delivery principles

- Implement one milestone at a time and close its acceptance criteria before advancing.
- Plan and review the dependency graph before coding; use small, auditable PRs.
- Keep client capture, API ingestion, event processing, qualification, fraud, eligibility and ledger accounting as separate layers.
- Establish metrics and tests before increasing volume.
- No cash payout, wallet, token-transfer or blockchain work is part of the current FOCUS-generation phase.

## FOCUS Phase 1 — activity to account credit

**Scope boundary:** from meaningful client activity through validated FOCUS generation and storage in the user's account. It does not include FOCUS-to-FOCS conversion, Polygon deployment, embedded wallet operations, redemption, cash payout settlement or token withdrawals.

### M1 — Activity taxonomy and event contract

Define event domains, event catalogue, shared envelope, payload schemas, versioning, identity and ingestion semantics. Decisions 1–3 are approved; Decision 4 remains pending. Exit only when each event has an owner, schema, source, validation and abuse analysis.

### M2 — Flutter tracking SDK and instrumentation

Implement shared event capture, session context, app/platform metadata, local persistence and consent-aware instrumentation. Avoid instrumenting every tap as rewardable activity. Add lifecycle, offline, duplicate and app-upgrade tests.

### M3 — GraphQL ingestion layer

Define batch mutation, acknowledgement shape, validation errors, partial batch handling, rate limits and observability. Keep the resolver fast and bounded. Add schema and integration tests.

### M4 — Security, validation and idempotency

Authenticate every batch, derive actor identity server-side, validate payloads, reject malformed or unauthorized events, deduplicate IDs and prevent replay/tampering. Ensure event ingestion cannot credit a balance directly.

### M5 — Asynchronous processing

Implement durable enqueue/outbox behaviour, workers, retries, dead-letter/review handling and replay protection. Do not couple worker execution to client response timing.

### M6 — Metrics and aggregation

Build auditable daily, weekly, monthly and lifetime aggregates from accepted events. Distinguish raw events from qualified activity and from credited rewards. Define late-arrival and correction handling.

### M7 — Qualified activity engine

Define format-specific qualification for reading, watching, learning and other approved activities. Use server-observed and corroborated signals where possible. Client watch duration, completion and visibility values are not sufficient on their own.

### M8 — Fraud and quality engine

Detect duplicate/replay activity, abnormal velocity, automated behaviour, coordinated manipulation and invalid content. Support reason codes, review, reversals and model/rule versioning. Do not expose private fraud signals to clients.

### M9 — Reward eligibility engine

Apply account, content, geography, age, consent, policy, quality and milestone eligibility rules. Keep eligibility separate from the reward amount formula. Make rule versions auditable.

### M10 — Numerical FOCUS engine

Calculate deterministic reward amounts using versioned configuration. Apply caps and rounding rules only after they are approved. Every calculation must be reproducible from input events, eligibility decision and configuration version.

### M11 — Reserve, ledger and account credit

Validate reserve/accounting constraints, create an append-only ledger transaction and credit the user's FOCUS account atomically. Enforce unique source references, idempotency, audit metadata and linked reversal entries.

### M12 — Monitoring and production validation

Provide operational dashboards, admin reconciliation, backfill controls, alerting, runbooks, abuse review and staged rollout. Demonstrate that retries do not double-credit and that event/ledger totals reconcile.

## Suggested dependency graph

~~~mermaid
flowchart TD
  M1[M1 taxonomy and contract] --> M2[M2 Flutter tracking]
  M1 --> M3[M3 GraphQL ingestion]
  M2 --> M3
  M3 --> M4[M4 security and idempotency]
  M4 --> M5[M5 async processing]
  M5 --> M6[M6 aggregation]
  M6 --> M7[M7 qualification]
  M7 --> M8[M8 fraud and quality]
  M8 --> M9[M9 eligibility]
  M9 --> M10[M10 FOCUS calculation]
  M10 --> M11[M11 reserve and ledger]
  M11 --> M12[M12 production validation]
~~~

Some activities can be developed in parallel after their interface contracts are approved, but milestone acceptance remains sequential.

## Later phases — explicitly out of scope for Phase 1

- Creator ad revenue ingestion, attribution and revenue reconciliation.
- Monthly payout processing, ₹500 threshold and the previously discussed 10th–15th payout window.
- Bank transfer and UPI settlement.
- FOCUS-to-FOCS conversion, Polygon contracts and embedded/MPC wallet operations.
- KYC/AML, tax workflows, wallet transfers, withdrawals and token launch.

These remain separately gated by legal, finance, security and operational readiness.
