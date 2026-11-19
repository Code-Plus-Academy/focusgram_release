# Platform Architecture and System Boundaries

## Current platform shape

FocusGram is implemented as a multi-client product with a shared backend:

- **Android/mobile:** Flutter application. The active project context identifies the current app under the Mobile repository's Mobile/Mobile path and package ID in.codeplusacademy.focusgram. Verify the current tree before editing; do not revive the older legacy mobile project by assumption.
- **Web:** Next.js front end. The repository README describes deployment through Cloudflare Workers using the OpenNext adapter.
- **Backend:** AWS-hosted Node.js application managed with PM2 in the reported production setup. Apollo GraphQL v4 is the primary application API.
- **Database:** PostgreSQL is the transactional source of truth. The existing backend has separate Social and Content database pools and DataLoader-based batching.
- **Media:** S3 is the target storage direction for media and attachments as Cloudinary is phased out. Presigned upload and server-side validation are required.
- **Special-purpose storage:** Project Showcase storage is being moved to a dedicated DynamoDB table named focusgram_showcase. This is module-specific and does not make DynamoDB the general transactional database.
- **Recommendation/feature processing:** a separately deployed FocusGram feature processor exists. Recommendation inputs and outputs must remain versioned and privacy-aware.

## Known endpoints and deployment references

- Web production URL: https://codeplusacademy.in
- Web beta URL: https://beta.codeplusacademy.in
- API URL: https://api.codeplusacademy.in
- GraphQL entry points reported in the existing backend: /graphql and /api/graphql.

These are deployment references, not permission to assume a route is healthy or to change production configuration. Verify runtime configuration and health before release.

## Architectural direction

**RECOMMENDED:** keep the primary backend as a modular monolith until measured scale, team ownership or operational isolation justifies service extraction. Maintain explicit domain boundaries and asynchronous processing so future extraction remains feasible.

GraphQL is the client-facing contract, not the background processing engine. A resolver should authenticate, validate, persist and acknowledge work; expensive qualification, AI, fraud and reward processing should execute asynchronously.

## Domain boundaries

1. Identity, authentication and profile.
2. Social graph, Feed and engagement.
3. Content catalogue, Explore and media metadata.
4. Notes Arena taxonomy, submissions and moderation.
5. Articles and learning resources.
6. Messaging, conversations, attachments and notifications.
7. Project Showcase and GitHub integrations.
8. Studio and media creation.
9. Ads, attribution and creator eligibility.
10. Activity telemetry, qualification and trust/fraud.
11. Rewards and FOCUS accounting.
12. Support, safety, administration and audit.

Domains can share platform infrastructure, but must not share business rules implicitly. In particular, advertising revenue allocation and activity-based rewards are separate accounting sources.

## Conceptual activity-to-FOCUS flow

~~~mermaid
flowchart TD
  A[Flutter activity signals] --> B[Apollo GraphQL batch ingestion]
  B --> C[Auth and schema validation]
  C --> D[Durable event storage]
  D --> E[Async processing]
  E --> F[Normalization and qualification]
  F --> G[Trust and fraud controls]
  G --> H[Reward eligibility]
  H --> I[FOCUS calculation]
  I --> J[Ledger transaction]
  J --> K[User FOCUS account]
~~~

This is a target workflow, not a statement that every box is implemented. Delivery semantics are still pending M1 Decision 4.

## Separate creator-advertising flow

~~~mermaid
flowchart TD
  A[Ad network revenue and ILRD] --> B[Attribution and validation]
  B --> C[Eligible content and creator checks]
  C --> D[Revenue reconciliation]
  D --> E[Creator Earnings sub-ledger]
  E --> F[FOCUS accounting]
~~~

The creator advertising flow must not be treated as an activity-event reward. Ad impressions/clicks must not be counted as ordinary activity rewards.

## Data ownership principles

- PostgreSQL owns authoritative account, event and ledger records where transactional consistency is required.
- S3 stores media objects; relational records store metadata and ownership references.
- DynamoDB is reserved for the specifically designed Showcase use case unless a separate ADR approves another use.
- Derived analytics and recommendation features are not allowed to overwrite authoritative ledger or identity records.
- All cross-domain writes need explicit ownership, idempotency and audit behaviour.

## Existing implementation observations to re-verify

Prior repository audits reported Apollo GraphQL v4, approximately 10 DataLoaders, a depth limit of 6, separate Social and Content pools, and a large remaining REST surface for uploads, webhooks and health. A prior route audit counted more than 135 REST endpoints and 211 method/route combinations. These are historical baselines; re-count from the current main branch before using them as current inventory or performance claims.
