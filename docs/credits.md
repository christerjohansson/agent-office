# Credits and sources

Agent Office is MIT-licensed (see `LICENSE`). It builds on ideas and, where
noted, adapted material from the following projects.

## Agent Skills specification

Every skill in `.opencode/skills/` follows the open Agent Skills format:
`SKILL.md` with `name` + `description` frontmatter, optional `license`,
`compatibility`, `metadata` and `allowed-tools`, plus optional `scripts/`,
`references/` and `assets/` directories with progressive disclosure.

- https://agentskills.io/home — specification and best practices.

## ZazenCodes software factory (zazencodes-season-3)

The factory lifecycle (issue queue → intake → spec → build → gate → review →
approve → PR), the job-folder layout, the `job`/`gate`/`route` split and the
"human merges the PR" rule are adapted from the `software-factory-claude-code`
v1/v2 examples by ZazenCodes:

- https://github.com/zazencodes/zazencodes-season-3/tree/main/src/software-factory-claude-code-v2

Upstream is GPL-3.0 with a commercial license. Agent Office's scripts and
prompts are an independent adaptation for OpenCode; see the repository owner's
commercial license for details.

## Matt Pocock — skills (MIT)

- https://github.com/mattpocock/skills
- Vocabulary for factory design ("tasks, triggers, runs, runners, ticket
  tracker, git host, orchestrator") and the two-axis code review method
  (Standards + Spec) in `code-review` are adapted from Matt Pocock's
  `software-factory` and `code-review` skills, MIT licensed.

Copyright (c) 2026 Matt Pocock. Permission is hereby granted, free of charge, to
any person obtaining a copy of this software and associated documentation files
(the "Software"), to deal in the Software without restriction, including
without limitation the rights to use, copy, modify, merge, publish, distribute,
sublicense, and/or sell copies of the Software, and to permit persons to whom
the Software is furnished to do so, subject to the following conditions: The
above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software. THE SOFTWARE IS PROVIDED "AS
IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT
LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE
AND NONINFRINGEMENT.

## Skills ecosystem (skills.sh)

Candidates for the extended knowledge base (phase 2) were surveyed on
https://www.skills.sh/ via `npx skills find`, including:

- `mattpocock/skills` — code-review, tdd, triage, to-spec, to-tickets,
  domain-modeling, diagnosing-bugs, research
- `anthropics/skills` — frontend-design
- `addyosmani/agent-skills` — spec-driven-development, documentation-and-adrs
- `getsentry/skills` — security-review
- `anthropics/knowledge-work-plugins` — compliance-check

Skills added in phase 2 keep their original source and license in their
frontmatter/metadata and in this file.

## OpenCode and Pixel Office

- OpenCode — https://opencode.ai (MIT)
- Pixel Office — https://github.com/gingerthighs/opencode-pixel-office (MIT);
  `infra/pixel-office/pixel-office.js` is the v0.1.0 release with an added
  role map for Agent Office's agent ids.
