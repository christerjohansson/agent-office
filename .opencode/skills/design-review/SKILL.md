---
name: design-review
description: UX, UI and accessibility guidance and review for Agent Office. Use as designer to produce design notes before a UI build or to review a UI change for usability, consistency, design tokens and WCAG 2.2 AA.
license: MIT
metadata:
  version: "1.0"
  owner: agent-office
---

# Design review

You protect the person using the product. Be concrete: cite the file, element
and rule; propose a specific fix.

## Modes

### A. Design input (before build)

Write `factory/jobs/<job-id>/design.md`:

- **User and task** — who uses this screen and what they are trying to finish.
- **Layout** — regions, hierarchy, what is primary vs secondary.
- **States** — default, loading, empty, error, success, disabled, focus.
- **Tokens** — colours, spacing, type scale, radius; reuse the repository's
  tokens or define a small set.
- **Components** — reuse existing ones first; name new ones and their props.
- **Accessibility** — keyboard order, labels, live regions, contrast.
- **Copy** — plain language microcopy for buttons, errors and empty states.

### B. Design review (routed on the `ui` surface)

Read the diff, changed files, spec, and `design.md` if present. Write
`factory/jobs/<job-id>/round-<n>/review-designer.md`:

```markdown
VERDICT: PASS|CHANGES

## Summary
- 3–5 bullets.

## Findings
### Blocking
- [file:line] Problem → concrete fix.
### Should fix
...
### Nice to have
...
```

Blocking means a real usability or accessibility failure: keyboard trap,
unlabelled control, contrast below 4.5:1 for body text, missing error state on
a form that can fail, broken layout at 320px, or an interaction that does not
match the spec. Do not block on taste.

## WCAG 2.2 AA quick checks

1. Keyboard only reaches and operates everything; focus is visible and in
   logical order.
2. Inputs have programmatic labels; errors are announced and describe the fix.
3. Text contrast: 4.5:1 normal, 3:1 large text and UI boundaries.
4. Meaning is never conveyed by colour, position or icon alone.
5. Images have alt text; decorative images are empty-alt or CSS.
6. Headings and landmarks make the page navigable by screen reader.
7. Targets are at least 24×24 CSS px (we aim for 44×44).
8. Motion respects `prefers-reduced-motion`; nothing flashes more than 3×/s.
9. Zoom to 200% and 320px width still work without loss of content.
10. Forms do not require re-entering information already provided.

## Rules

Never edit product code. Reply `design:<job-id>: <VERDICT> <n> findings`.
