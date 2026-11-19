# Source of Truth and Documentation Governance

## Purpose

This repository records the product knowledge needed by product, engineering, design, legal, QA and autonomous coding agents working on FocusGram. It consolidates prior decisions and known implementation context into a navigable baseline.

This is a structured consolidation, not a verbatim export of every historical chat. Where the available history does not establish a decision, this knowledge base says so instead of inventing one. Existing repository-specific specifications remain linked and authoritative for their own modules.

## Status labels

- **APPROVED** — a product or architecture choice explicitly selected by the product owner.
- **CURRENT** — observed in a repository or previously reported as implemented; verify against the current branch before relying on it.
- **RECOMMENDED** — an engineering or product recommendation that still needs approval where it changes scope or policy.
- **PENDING** — unresolved decision; agents must not silently choose.
- **LEGAL REVIEW REQUIRED** — not publishable or operational until qualified counsel and relevant finance/compliance specialists review it.
- **DRAFT** — working text for review, not a public policy.

## Authority hierarchy

1. Explicit product-owner decisions recorded in the decision register.
2. Merged code and current production configuration for implementation truth.
3. Accepted module specifications and tests in the owning code repository.
4. Open PRs as proposed changes only.
5. This knowledge base for cross-platform intent, shared contracts and workstream coordination.
6. Agent assumptions only when explicitly labelled as assumptions and approved before they become requirements.

If a document conflicts with code, do not automatically edit either. Record the discrepancy, identify the owning repository and raise it for resolution.

## Repository boundaries

- This repository owns shared product intent, platform architecture, cross-repo contracts, design standards, release criteria and the legal-documentation workstream.
- Back-end owns API/server implementation and backend module specifications.
- Front-end owns the web client.
- Mobile owns the Flutter client.
- The recommendation feature processor owns its separately deployed recommendation/feature-processing workload.
- Reusable standalone libraries remain in their own repositories.

Do not copy secrets, production credentials, private user data, signing keys, wallet keys or raw personal data into documentation.

## Change control

Every material change to a product rule must include: decision owner, status, rationale, impacted surfaces, API/data effects, migration/rollout plan, acceptance criteria and rollback considerations. Update the decision register and affected specifications in the same PR.

Legal/public-document changes require a separate legal-review status. Never mark a public policy approved merely because its Markdown draft has been merged.
