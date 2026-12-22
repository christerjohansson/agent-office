# Credits, sources and licenses

Agent Office is MIT-licensed (see `LICENSE`). Skills in `.opencode/skills/`
follow the open Agent Skills format: `SKILL.md` with `name` + `description`
frontmatter, optional `license`, `metadata`, plus `references/`, `scripts/`
and `assets/` directories with progressive disclosure.

## Agent Skills specification

- https://agentskills.io/home and https://agentskills.io/specification —
  format, naming rules, frontmatter fields, optional directories and
  progressive-disclosure guidance followed by every skill in this repository.

## ZazenCodes software factory (zazencodes-season-3)

The factory lifecycle (issue queue → intake → spec → build → gate → review →
approve → PR), the job-folder layout, the `job` / `gate` / `route` split and
the "human merges the PR" rule are adapted from the
`software-factory-claude-code` v1/v2 examples by ZazenCodes:

- https://github.com/zazencodes/zazencodes-season-3/tree/main/src/software-factory-claude-code-v2

Upstream is GPL-3.0 with a commercial license. Agent Office's scripts and
prompts are an adaptation for OpenCode; see the repository owner's commercial
license for details.

## Matt Pocock — skills (MIT)

- https://github.com/mattpocock/skills
- Pinned commit: `6634aff3416b6cd9cc6ac825ab68349096ff35eb`
- License text: `docs/licenses/mattpocock-skills-MIT.txt`

Imported, adapted to Agent Office paths/OpenCode and attributed in each
skill's `metadata`:

| Skill | Upstream path | Adaptation |
|---|---|---|
| `tdd` | `skills/engineering/tdd` | relative reference paths; `agents/openai.yaml` omitted |
| `diagnosing-bugs` | `skills/engineering/diagnosing-bugs` | unchanged content, scripts kept |
| `domain-modeling` | `skills/engineering/domain-modeling` | references moved under `references/` |
| `codebase-design` | `skills/engineering/codebase-design` | references moved under `references/` |
| `to-spec` | `skills/engineering/to-spec` | writes `factory/jobs/<job-id>/spec.md` instead of publishing to a tracker; invocable by the model |
| `to-tickets` | `skills/engineering/to-tickets` | writes `factory/jobs/<job-id>/tickets.md`; no tracker writes unless the human asks |
| `pr` | `skills/engineering/pr` | unchanged (upstream credits: Dex Horthy / Humanlayer "show-me", kept in metadata) |
| `research` | `skills/engineering/research` | unchanged |
| `retro` | `skills/engineering/retro` | `CLAUDE.md` references adapted to `AGENTS.md`; invocable by the model |
| `grilling` | `skills/productivity/grilling` | unchanged |
| `writing-for-agents` | `skills/productivity/writing-for-agents` | `AGENTS.md` used for project instructions; reference moved under `references/` |

The factory design vocabulary used in `docs/architecture.md` (task, trigger,
run, runner, ticket tracker, git host, orchestrator; "start slow") also comes
from Matt Pocock's `software-factory` skill.

## Addy Osmani — agent-skills (MIT)

- https://github.com/addyosmani/agent-skills
- Pinned commit: `6d9652ef3c1d10676d2bd61284e66c86cd3c6b41`
- License text: `docs/licenses/addyosmani-agent-skills-MIT.txt`

Imported and attributed in each skill's `metadata`:

| Skill | Adaptation |
|---|---|
| `accessibility-engineering` | copied with `scripts/audit-a11y.sh` and `references/shared/accessibility-checklist.md` |
| `documentation-and-adrs` | `CLAUDE.md` references adapted to `AGENTS.md` |
| `planning-and-task-breakdown` | copied with `references/shared/definition-of-done.md`; `CLAUDE.md` → `AGENTS.md` |
| `api-and-interface-design` | unchanged |
| `spec-driven-development` | Phase 4 points at `factory-implementation` and `tdd`; job artifacts note added |

## Anthropic — skills and knowledge-work-plugins (Apache-2.0)

- https://github.com/anthropics/skills (commit `c82f95bc9d46711013adb11f692bcd915f559ce0`)
  — `frontend-design` (`skills/frontend-design`), Apache License 2.0:
  `docs/licenses/anthropics-skills-frontend-design-Apache-2.0.txt` and
  `.opencode/skills/frontend-design/LICENSE.txt`.
- https://github.com/anthropics/knowledge-work-plugins (commit `cda82fc853026cda5cfac488ea6d931cf5c89859`)
  — `compliance-check` (`legal/skills/compliance-check`), Apache License 2.0:
  `docs/licenses/anthropics-knowledge-work-plugins-Apache-2.0.txt`.
  Adaptations: Claude-specific `argument-hint` removed, `/compliance-check`
  slash usage replaced with instructions for the Agent Office workflow, the
  external `CONNECTORS.md` link removed.

## Skills surveyed on skills.sh (not imported)

Surveyed via `npx skills@latest find` on https://www.skills.sh/ but not copied:

- `mattpocock/skills` — code-review, triage, research, retro, implement,
  to-tickets, domain-modeling, diagnosing-bugs, software-factory
- `anthropics/skills` — frontend-design (imported, see above)
- `addyosmani/agent-skills` — spec-driven-development, documentation-and-adrs,
  code-review-and-quality (other skills not imported to keep the base focused)
- `getsentry/skills` — security-review (reference material is CC-BY-SA 4.0,
  so it was reviewed but not imported; our `security-review` skill is original)
- `anthropics/knowledge-work-plugins` — compliance-check (imported)

## OpenCode and Pixel Office

- OpenCode — https://opencode.ai (MIT)
- Pixel Office — https://github.com/gingerthighs/opencode-pixel-office (MIT);
  `infra/pixel-office/pixel-office.js` is the v0.1.0 release with an added
  role map for Agent Office's agent ids.
