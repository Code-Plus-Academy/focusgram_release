# UI/UX System and Interaction Standards

## Brand direction

FocusGram should feel modern, premium, focused and credible. Avoid a childish visual language, excessive decoration, heavy borders or generic AI-template layouts.

### Recorded brand tokens

| Token | Light theme | Dark theme |
|---|---|---|
| Background | #F8FAFC | #0B0F14 |
| Surface | #FFFFFF | #111827 |
| Border | #E5E7EB | use restrained dark-surface contrast |
| Primary text | #0F172A | light high-contrast text |
| Secondary text | #64748B | muted readable text |
| Brand accent | #7A00FF | #9333EA |

Keep typography legible, hierarchy deliberate, cards rounded, spacing consistent and borders subtle. Do not use accent colour as a substitute for contrast.

## Shared interaction language

- Label positive reactions **Clap**, not Like.
- Use consistent share affordances and native share-sheet integration.
- Save destinations are content-aware: playlist for videos, collection for Feed posts, study pack for Notes.
- Reuse interaction patterns for loading, empty, error, offline, retry, disabled, selected and success states.
- Show clear pressed/selected states and prevent duplicate submissions.
- Preserve meaningful state when users navigate between a list, editor, preview and published detail.

## Responsive principles

- Mobile-first touch targets and keyboard-safe forms.
- Web and mobile should share product behaviour and terminology, while adapting layout to the platform.
- Support narrow screens without horizontal overflow or clipped primary actions.
- Respect system light/dark preference and persist the user's explicit theme choice.
- Keep skeleton/loading states stable; do not flash blank white surfaces during app startup.
- Images, video and documents must have predictable aspect ratios, loading placeholders and failure states.

## Content card requirements

Cards must make the creator, content type, title, key metadata and primary action easy to scan. Avoid oversized media that pushes all useful context below the fold. Ensure text wraps without overlapping tags or controls. Use SVG brand marks where the product identity requires a logo rather than generic file icons.

## Notes Arena taxonomy selectors

The selected workflow direction is database-first, searchable and debounced:

1. Load canonical taxonomy values from the backend.
2. Search server-side as the user types, with debounce and stale-request protection.
3. Display selected values as stable chips/labels with clear remove/change affordances.
4. Apply the same selector contract to each database-backed taxonomy field, not just College.
5. Provide a distinct “College not listed?” / “Not found?” suggestion path.
6. A suggestion is a proposal pending verification, not a canonical taxonomy entity.
7. Clearly communicate whether a selected/suggested value is verified, pending or unavailable.
8. Do not lose the rest of the form when a search has no result or a suggestion is submitted.

Do not implement taxonomy as an unbounded free-text field. The backend remains the authority for canonical entity identity and moderation state.

## Quality bar

Use visual review on real devices and representative web viewports. Check selection and scrolling behaviour, focus/keyboard handling, tap target overlap, contrast, truncation, dynamic text length, loading, error and offline states. A passing unit test does not replace a visual interaction audit.
