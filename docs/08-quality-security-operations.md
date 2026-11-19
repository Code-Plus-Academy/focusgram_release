# Quality, Security, Performance and Operations

## Test strategy

Use layered verification:

- Unit tests for business rules, selectors, state transitions and pure calculations.
- Integration tests for database writes, GraphQL resolvers, workers, storage and vendor adapters.
- Contract tests for GraphQL schema, event payloads, webhooks and cross-repo APIs.
- End-to-end tests for critical user journeys.
- Visual QA for mobile and web layouts, interaction states and accessibility.
- Security tests for authentication, authorization, uploads, replay, injection, abuse and sensitive-data leakage.
- Load tests for hot paths, ingestion batches, worker queues, DB pools and feed/Explore traffic.
- Reconciliation tests for rewards and creator earnings.

## Performance audit requirements

For each API surface, report route/query/mutation inventory, callers, request volume, payload size, DB access, cache behaviour, p50/p95/p99 latency, error rate and timeout/retry behaviour. Measure both request quantity and response timing; a route count alone is not an API quality assessment.

Track:
- requests and accepted/rejected events per second;
- GraphQL operation latency and error rates;
- DB query latency, pool wait time and connection utilization;
- cache hit/miss and DataLoader batch size;
- worker queue lag, throughput and dead-letter count;
- duplicate/replay rate and ingestion acknowledgement time;
- qualification, fraud and reward-processing latency;
- FOCUS ledger-credit success and reconciliation mismatch count;
- upload success, duration and failure reasons;
- notification delivery and message synchronization lag.

Do not invent SLOs. Establish baselines from load tests, then approve p50/p95/p99 budgets per operation and service tier.

## Security and privacy controls

- Authenticated identity and per-resource authorization.
- Rate limiting, payload bounds, query depth/complexity control and abuse protection.
- Secure secret management and least-privilege infrastructure access.
- Upload validation and malware/content scanning appropriate to the file type and risk.
- Verified webhook signatures, event replay protection and idempotent consumers.
- Encryption in transit and appropriate encryption at rest.
- Log redaction, retention and access audit.
- Admin RBAC, maker-checker for financial changes and immutable audit trails.
- Documented incident response, backup restoration and disaster recovery exercises.

## Observability

Use structured logs, metrics and traces with correlation IDs. Do not place user, content, event, email, phone or other high-cardinality/personal identifiers in metric labels. Use trace/log fields with access controls and retention instead.

## Release operations

- Use staged rollout and feature flags for high-risk changes.
- Validate migration compatibility across old and new mobile/web versions.
- Have rollback steps for code, schema, data backfill and vendor configuration.
- Verify health and alerting after deployment.
- Reconcile financial/reward systems after each rollout.
- Preserve evidence of tests and manual QA in each PR.
- Stop rollout automatically or manually on data-integrity, privacy or security regressions.

## Open operational controls

The exact production SLOs, alert thresholds, support staffing, disaster-recovery targets and compliance evidence retention are pending measurement and owner approval.
