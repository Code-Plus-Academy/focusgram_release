# Agent Operating Guide — FocusGram

## Mission

Use this knowledge base as shared context when planning, auditing, implementing or reviewing FocusGram. Agents must preserve approved product decisions, maintain repo boundaries and produce verifiable engineering evidence.

## Before implementation

1. Read this README, the relevant domain specification and the decision register.
2. Inspect the current default branch and relevant open PRs in the owning repository.
3. Identify active code paths. Do not assume an old file, branch, API route or client module is still canonical.
4. Map dependencies across backend, web and mobile before changing a shared contract.
5. Identify privacy, security, legal, moderation, financial and operational effects.
6. Create or update an implementation plan with small milestones and acceptance criteria.
7. Ask for product-owner approval when a pending decision affects user-visible behaviour, money, privacy, scope or architecture.

## LLM Council review for material changes

For cross-cutting or high-risk work, obtain an architecture review covering:

- systems design and domain boundaries;
- UI/UX and accessibility;
- API contracts, versioning and integration;
- data integrity, security and privacy;
- scalability, performance and observability;
- failure modes, rollback and operational ownership.

Record the debate's key trade-offs, final recommendation, rejected options and approval state. A council recommendation is not a product-owner decision.

## Implementation rules

- Work on a feature branch and open a PR; do not commit directly to main.
- Keep PR scope coherent and identify cross-repo merge order.
- Preserve existing module specifications, migrations and public contracts.
- Do not silently replace current infrastructure or introduce a microservice without an ADR.
- Do not hard-code taxonomy, technology lists, reward rates, ad rules or policy text that should be data/config driven.
- Treat user-provided client telemetry as untrusted.
- Keep Activity Rewards and Creator Earnings separate.
- Never activate payout, wallet, FOCS or blockchain functionality without the relevant legal and product gates.
- Do not put secrets or real personal data in code, fixtures, logs or documentation.

## Verification and reporting

Every PR must state:
- Problem and scope.
- Approved decisions relied upon.
- Files/modules changed.
- API/data/schema changes and compatibility effects.
- Security/privacy/moderation/financial implications.
- Tests actually run, command, count and outcome.
- Tests not run and why.
- CI status and links.
- Performance evidence where the change affects hot paths.
- Visual QA evidence where the change affects UI.
- Rollback or mitigation plan.
- Follow-up issues and unresolved decisions.

Never claim tests passed unless they were executed. A CI rate limit or unavailable runner must be reported as blocked, not converted into a pass.

## Documentation maintenance

Update the relevant product spec, decision register and repo map in the same PR when behaviour or status changes. Keep public policy drafts in the legal folder and mark them DRAFT until counsel signs off. Do not turn a working draft into approved policy based on an engineering merge.
