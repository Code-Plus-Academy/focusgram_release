# Monetization, Creator Earnings and FOCUS Accounting

## Model separation

FocusGram has two distinct earning sources and must maintain separate sub-ledgers:

1. **Activity Rewards:** FOCUS earned by users for approved, meaningful activity such as learning, reading, constructive discussion, creation, publishing and milestones.
2. **Creator Earnings:** FOCUS allocated from eligible, reconciled creator advertising revenue.

They can feed a unified FOCUS balance/accounting service, but they are not the same eligibility model or revenue source. An event in the activity stream must never be treated as advertising revenue.

## Activity Rewards principles

- Reward meaningful and policy-compliant activity, not every UI event.
- Do not reward ordinary AdMob impressions or clicks through the Activity Rewards pipeline.
- Apply format-specific qualified activity and trust checks before reward eligibility.
- Treat views, watch duration, completion, impressions and engagement as evidence signals, not conclusive proof.
- Maintain rule/model versioning and a reason for every qualified, rejected, held or reversed decision.
- Numerical reward rates have not been finalized in this baseline.

## Creator advertising model — recorded business decisions

- Feed eligible creator content: working revenue allocation is 60% creator / 40% platform.
- Explorer revenue: 100% platform under the currently recorded model.
- Creator revenue allocation is based on eligible, attributed and reconciled ad revenue, not on raw activity events.
- The platform may consider retroactive creator allocation for eligible content after the creator qualifies; exact accounting and legal policy must be defined before activation.
- Creator eligibility uses a hybrid model with quality, authenticity and anti-fraud signals.
- The working qualified-view threshold recorded in prior decisions is 2,000 at both content and account scope. Format-specific qualification rules and anti-abuse checks still need explicit specification.
- AI-assisted adaptive qualification was selected as the direction, with versioned rules/models and explainable reason codes.
- Creator verification states discussed: verified creator indicator, premium brand-colour indicator and institution/college indicator. Criteria and display rules must be finalized and independently verified.

## Ad experience guardrails recorded

- Ad placement and frequency are server-controlled and adaptive.
- Initial Feed guardrail: approximately one ad after three organic posts, with at least 90 seconds between ads.
- Initial Explore guardrail: approximately one ad after five content interactions.
- No hard-coded session-wide maximum was selected; ad-network policy, user experience, consent and safety protections still apply.
- Ad personalization requires an understandable consent choice.
- Ad revenue should be verified and reconciled against network reporting and impression-level revenue data where available.

These are rollout defaults to validate with the ad network and product analytics, not a promise of fixed ad frequency.

## FOCUS and downstream value

FOCUS is the internal reward/accounting unit intended to represent accumulated value in the product. The previously discussed target denomination of 1 FOCUS = ₹1 is a design intention only. It must not be communicated as guaranteed cash value, stored value, legal tender, a deposit or an unconditional redemption promise until qualified Indian legal and finance advisers approve the model and public terms.

Earlier discussions also included a later FOCS token, Polygon deployment, embedded/MPC wallet, ERC-20-compatible design, supply/burn mechanics and ecosystem utility. Those are future-phase concepts, not active Phase 1 scope.

## Later payout concepts — not Phase 1

Previously discussed operational parameters include a ₹500 cash payout threshold, a payout window around the 10th–15th of a month, and potential bank transfer, UPI and FOCS routes. These must remain disabled until legal classification, KYC/AML, tax, accounting, payment-provider, fraud and operational controls are approved. FOCS must not be offered as an operational payout method before the token phase is separately authorized.

## Ledger controls — recommended implementation baseline

- Append-only entries; corrections are linked reversals/adjustments, not silent edits.
- Every credit references a unique source event, reward calculation or creator-revenue allocation.
- Enforce idempotency at the transaction boundary.
- Store amount, unit, account, sub-ledger, reason, rule version, source reference, timestamps and actor/audit metadata.
- Make balance changes atomic with ledger-entry creation.
- Reconcile activity issuance, creator earnings, adjustments and account balances.
- Separate pending, held, approved, credited, reversed and disputed states.
- Require role-based authorization and maker-checker approval for privileged financial adjustments.

These accounting controls are engineering recommendations; finalize through the accounting/finance design review.

## Phase 1 acceptance boundary

Phase 1 is complete only when eligible activity creates a deterministic FOCUS ledger credit and the corresponding account balance is stored and reconciled. No exchange, payout, withdrawal, wallet transfer or blockchain transaction is required or permitted by this phase.
