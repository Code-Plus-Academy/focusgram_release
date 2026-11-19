# Product Workflows and Acceptance Criteria

This document defines cross-platform acceptance expectations. Feature-specific repositories may add stricter module criteria.

## Notes Arena — taxonomy selection and publishing

- Canonical selector values are loaded from backend-controlled data.
- Search is debounced and uses server-side matching.
- Older search responses cannot overwrite newer query results.
- Search supports loading, no-results, retry and offline/error states.
- “Not found?” creates a suggestion request with enough context for moderation and verification.
- Pending suggestions are visibly differentiated from verified canonical entries.
- Publishing with a pending suggestion follows the approved backend policy; the client must not falsely label the suggestion as verified.
- All required taxonomy fields are validated before submission.
- The user's selections remain stable when switching fields, scrolling, opening the keyboard or returning from a suggestion flow.
- No selected label is clipped, duplicated, hidden under an overlay or lost on submit.
- The form prevents duplicate requests and shows a meaningful submission outcome.
- Mobile and web use the same taxonomy semantics and status labels.

## Feed, Explore, Articles and saved content

- Clap state is consistent across all surfaces and survives refresh.
- Share creates a valid deep link with the correct destination route.
- Save uses the correct destination type: playlist, collection or study pack.
- Media cards handle loading, playback failure and network interruption.
- Video navigation does not prematurely redirect the user away from the in-app loading/playback state.
- Content detail, profile and feed views display consistent creator and content metadata.
- Recommendations are measurable and explainable through bounded product signals; do not rank solely on raw tap count.

## Direct Messages and attachments

- Conversation list and conversation detail use cache-first rendering where implemented, then reconcile with the server.
- Message delivery, retry and duplicate handling are explicit.
- Notifications identify the sender and open the correct conversation, not a generic “Direct Message” title.
- Images, video and PDF attachments show correct type, preview, upload progress, failure and retry states.
- The canonical media path is S3-based; validate ownership and file metadata server-side.
- Foreground and background notification behaviour are tested on real Android devices.
- Do not claim real-time delivery until WebSocket/session, reconnect, token refresh and ordering behaviour have been verified.

## Project Showcase

- Repository connection and selection are authorized and failure-safe.
- Basic and Enhanced presentation modes are clearly differentiated.
- Repository metadata comes from the connected repository/API; do not hard-code technologies or feature lists.
- Cards maintain readable title, tag, description, repository identity and action alignment.
- README rendering is readable and safe.
- GitHub branding uses the correct SVG asset where required.
- Visibility, pinning and publication state are explicit.
- Web/mobile behaviour is consistent where both clients expose the feature.

## Activity-to-FOCUS flow

- An unauthenticated or unauthorized batch cannot be accepted.
- Actor identity is derived from the authenticated server context.
- Malformed events are rejected with stable reason codes.
- Duplicate event IDs do not create duplicate accepted events or credits.
- Accepted events are durably stored before acknowledgement.
- Slow worker processing does not hold the GraphQL request open.
- Raw events, qualified activity, eligibility and FOCUS credit are separately queryable/auditable.
- A failed/retried worker does not issue a second FOCUS credit.
- The final account balance reconciles to the ledger.
- Every credit can be explained from source event(s), rule version and calculation result.
- No Activity Rewards credit is produced from ordinary ad impressions/clicks.

## API and platform acceptance

- Every new GraphQL field has input validation, authorization, error semantics and contract tests.
- Every public-facing resolver has pagination and query-cost safeguards as appropriate.
- Mutations are idempotent where retries can occur.
- Database indexes and migration/rollback plans accompany schema changes.
- Cross-repo changes specify merge order and compatible deployment order.
- New endpoints are included in route inventory and API-call-site mapping.

## Definition of Done

A feature is done only when: requirements and state transitions are documented; implementation is complete; unit/integration/contract tests pass; security and permissions are reviewed; error/loading/offline states are covered; visual QA is complete on representative devices/viewports; analytics and operational signals are added; migrations are reversible; support/admin impact is known; docs are updated; and the PR states exactly which tests were executed.

## Evidence requirements

PR authors must record the commands run, test counts and actual outcomes. If CI is unavailable, rate-limited or skipped, say so explicitly and attach the local/manual evidence. Never claim a test passed because it was written or because a previous branch passed.
