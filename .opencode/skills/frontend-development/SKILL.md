---
name: frontend-development
description: Frontend implementation guidance for Agent Office builders. Use when building UI: components, state, styling, responsive layout, accessibility, loading/empty/error states, and frontend tests.
license: MIT
metadata:
  version: "1.0"
  owner: agent-office
---

# Frontend development

Follow the repository's stack if one exists; otherwise use the simplest
viable approach named in the spec (e.g. semantic HTML + CSS + a little
JavaScript, tested in Python or Node). Do not introduce a framework the spec
does not ask for.

## Checklist

- **Semantics first**: headings in order, landmarks (`header`, `nav`, `main`,
  `footer`), labels tied to inputs, buttons for actions and links for
  navigation.
- **States**: every interactive or data-driven view has loading, empty,
  error and success states. Disable buttons while their action is in flight.
- **Responsive**: works from 320px wide up; avoid fixed widths and horizontal
  scroll; touch targets at least 44×44px.
- **Accessibility (WCAG 2.2 AA)**: keyboard reachable and operable, visible
  focus, colour contrast ≥ 4.5:1 for body text, no meaning conveyed by colour
  alone, descriptive alt text, `aria-live` for async status messages, respect
  `prefers-reduced-motion`.
- **Design tokens**: use existing CSS custom properties or design tokens for
  colour, spacing, radius and typography; do not scatter magic values. If the
  repo has none, define a small set at the top of the stylesheet.
- **Safe rendering**: never inject user or API text with `innerHTML` unless it
  is sanitised; prefer `textContent` and DOM APIs.
- **Performance**: no blocking third-party scripts, optimise images, keep
  layout stable, lazy-load only where it helps.
- **Tests**: cover user-visible behaviour (render, interaction, error state)
  with the repository's test tooling; add a small browser or DOM test when
  none exists.

## Report

In `build.md`, list the files changed and how each acceptance criterion was
verified (command or manual step).
