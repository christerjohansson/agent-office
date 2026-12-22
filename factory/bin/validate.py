#!/usr/bin/env python3
"""Validate the Agent Office repository.

Checks:
- .opencode/skills/*/SKILL.md follows the Agent Skills specification
  (agentskills.io): name matches directory, lowercase-hyphen regex, description
  length, markdown body, referenced files exist, SKILL.md under 500 lines.
- .opencode/agents/*.md: frontmatter has description, valid mode, model ref,
  and a non-trivial system prompt; all required agent ids exist; orchestrator
  is primary.
- JSON configs parse; reviewers and default agent exist.
- infra/pixel-office/pixel-office.js exists and maps our custom agent ids.
- Required files exist: AGENTS.md, README.md, factory/checks.sh.
"""
import json
import re
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parents[2]
errors = []
warnings = []

NAME_RE = re.compile(r"^[a-z0-9]+(-[a-z0-9]+)*$")
MODEL_RE = re.compile(r"^[a-z0-9][a-z0-9-]*/[A-Za-z0-9._/-]+$")

REQUIRED_AGENTS = {
    "orchestrator": "primary",
    "intake": "subagent",
    "project-manager": "subagent",
    "designer": "subagent",
    "frontend-dev": "subagent",
    "backend-dev": "subagent",
    "programmer": "subagent",
    "qa-engineer": "subagent",
    "reviewer-code": "subagent",
    "reviewer-security": "subagent",
    "compliance-officer": "subagent",
    "approver": "subagent",
    "explore": "subagent",
    "explorer": "subagent",
    "librarian": "subagent",
    "oracle": "subagent",
    "networth-worker": "subagent",
}
REQUIRED_SKILLS = {
    # core (phase 1)
    "factory-orchestration", "factory-intake", "spec-writing",
    "factory-implementation", "frontend-development", "backend-development",
    "design-review", "qa-verification", "code-review", "security-review",
    "compliance-review", "release-approval",
    # adaptation from mattpocock/skills (MIT)
    "tdd", "diagnosing-bugs", "domain-modeling", "codebase-design",
    "to-spec", "to-tickets", "pr", "research", "retro", "grilling",
    "writing-for-agents",
    # adaptation from addyosmani/agent-skills (MIT)
    "accessibility-engineering", "documentation-and-adrs",
    "planning-and-task-breakdown", "api-and-interface-design",
    "spec-driven-development",
    # adaptation from anthropics/skills and knowledge-work-plugins (Apache-2.0)
    "frontend-design", "compliance-check",
    # Pixel Office standard team roles (Ella/Emil/Lotte/Orla)
    "codebase-exploration",
}
PLUGIN_ROLES = [
    "intake", "project-manager", "frontend-dev", "backend-dev", "programmer",
    "qa-engineer", "reviewer-code", "reviewer-security", "compliance-officer",
    "approver",
]


def frontmatter(path):
    text = path.read_text(encoding="utf-8")
    if not text.startswith("---"):
        return None, text
    parts = text.split("---", 2)
    if len(parts) < 3:
        return None, text
    raw, body = parts[1], parts[2]
    fm = {}
    for line in raw.splitlines():
        if not line.strip() or line.lstrip().startswith("#"):
            continue
        if line[:1] in (" ", "\t"):
            continue  # nested mapping (metadata) - not needed at top level
        if ":" not in line:
            continue
        k, v = line.split(":", 1)
        fm[k.strip()] = v.strip().strip('"').strip("'")
    return fm, body


def require(cond, msg):
    if not cond:
        errors.append(msg)


def check_skills():
    root = REPO / ".opencode" / "skills"
    if not root.is_dir():
        errors.append("missing .opencode/skills directory")
        return []
    names = []
    skill_files = sorted(root.glob("*/SKILL.md"))
    for p in skill_files:
        rel = p.relative_to(REPO)
        d = p.parent.name
        fm, body = frontmatter(p)
        if fm is None:
            errors.append(f"{rel}: missing YAML frontmatter")
            continue
        name = fm.get("name", "")
        desc = fm.get("description", "")
        require(name == d, f"{rel}: frontmatter name '{name}' must equal directory '{d}'")
        require(bool(NAME_RE.match(name)) and len(name) <= 64,
                f"{rel}: name '{name}' must be lowercase-hyphen, 1-64 chars")
        require(1 <= len(desc) <= 1024, f"{rel}: description must be 1-1024 chars (got {len(desc)})")
        require(bool(body.strip()), f"{rel}: empty SKILL.md body")
        lines = (body or "").strip().splitlines()
        if len(lines) > 500:
            warnings.append(f"{rel}: body is {len(lines)} lines (recommended < 500); move detail to references/")
        for ref in set(re.findall(r"`(references/[A-Za-z0-9._/-]+)`", body or "")):
            require((p.parent / ref).exists(), f"{rel}: referenced file missing: {ref}")
        for ref in set(re.findall(r"`(scripts/[A-Za-z0-9._/-]+)`", body or "")):
            require((p.parent / ref).exists(), f"{rel}: referenced file missing: {ref}")
        for target in re.findall(r"\]\(([^)]+)\)", body or ""):
            t = target.split("#", 1)[0].strip()
            if not t or re.match(r"^[a-zA-Z][a-zA-Z0-9+.-]*:", t):
                continue  # external URL or anchor
            require((p.parent / t).resolve().exists(), f"{rel}: broken relative link: {target}")
        names.append(d)
    for s in sorted(REQUIRED_SKILLS):
        require(s in names, f"missing required skill: {s}")
    require(len(names) == len(set(names)), "duplicate skill directories")
    return names


def check_agents():
    root = REPO / ".opencode" / "agents"
    ids = []
    data = {}
    for p in sorted(root.glob("*.md")):
        rel = p.relative_to(REPO)
        aid = p.stem
        fm, body = frontmatter(p)
        if fm is None:
            errors.append(f"{rel}: missing YAML frontmatter")
            continue
        desc = fm.get("description", "")
        mode = fm.get("mode", "")
        model = fm.get("model", "")
        require(1 <= len(desc) <= 1024, f"{rel}: description must be 1-1024 chars")
        require(mode in ("primary", "subagent", "all"), f"{rel}: mode must be primary|subagent|all (got '{mode}')")
        require(bool(MODEL_RE.match(model)), f"{rel}: model '{model}' must be provider/model")
        require(len((body or "").strip()) >= 80, f"{rel}: system prompt is too short")
        ids.append(aid)
        data[aid] = {"mode": mode, "model": model}
    for aid, mode in REQUIRED_AGENTS.items():
        require(aid in ids, f"missing required agent: {aid}")
        if aid in data:
            require(data[aid]["mode"] == mode, f"agent {aid}: mode must be {mode} (got {data[aid]['mode']})")
    # Model policy (phase 1b): open-weights models on OpenCode Go.
    # deepseek-v4.1-flash builds and triages; glm-5.3 plans, reviews and approves.
    expected = {
        "orchestrator": "opencode-go/glm-5.3",
        "intake": "opencode-go/deepseek-v4.1-flash",
        "project-manager": "opencode-go/glm-5.3",
        "designer": "opencode-go/glm-5.3",
        "frontend-dev": "opencode-go/deepseek-v4.1-flash",
        "backend-dev": "opencode-go/deepseek-v4.1-flash",
        "programmer": "opencode-go/deepseek-v4.1-flash",
        "qa-engineer": "opencode-go/deepseek-v4.1-flash",
        "reviewer-code": "opencode-go/glm-5.3",
        "reviewer-security": "opencode-go/glm-5.3",
        "compliance-officer": "opencode-go/glm-5.3",
        "approver": "opencode-go/glm-5.3",
        # Pixel Office standard team: Ella/Emil (explorers), Lotte (librarian), Orla (oracle)
        "explore": "opencode-go/deepseek-v4.1-flash",
        "explorer": "opencode-go/deepseek-v4.1-flash",
        "librarian": "opencode-go/deepseek-v4.1-flash",
        "oracle": "opencode-go/glm-5.3",
        # presence marker for ephemeral networth worker containers
        "networth-worker": "opencode-go/deepseek-v4.1-flash",
    }
    for aid, model in expected.items():
        if aid in data:
            require(data[aid]["model"] == model,
                    f"agent {aid}: model must be {model} (got {data[aid]['model']})")
    return ids


def check_configs(agents):
    project_cfg = REPO / ".opencode" / "opencode.json"
    try:
        pcfg = json.loads(project_cfg.read_text(encoding="utf-8"))
    except Exception as e:
        errors.append(f".opencode/opencode.json: {e}")
        pcfg = {}
    require(pcfg.get("default_agent") == "orchestrator", "opencode.json default_agent must be orchestrator")
    require(pcfg.get("default_agent") in agents, "default_agent is not a defined agent")
    require(pcfg.get("model") == "opencode-go/glm-5.3",
            "opencode.json model must be opencode-go/glm-5.3")
    try:
        cfg = json.loads((REPO / "factory" / "config.json").read_text(encoding="utf-8"))
    except Exception as e:
        errors.append(f"factory/config.json: {e}")
        return
    reviewers = list(cfg.get("always_reviewers", [])) + list(cfg.get("surface_reviewers", {}).values())
    for r in reviewers:
        require(r in agents, f"factory/config.json reviewer '{r}' is not a defined agent")
    require(cfg.get("base_branch") == "main", "config base_branch must be main")
    require(isinstance(cfg.get("max_rounds"), int) and cfg["max_rounds"] >= 1, "config max_rounds must be >= 1")


def check_plugin():
    p = REPO / "infra" / "pixel-office" / "pixel-office.js"
    if not p.exists():
        errors.append("missing infra/pixel-office/pixel-office.js")
        return
    text = p.read_text(encoding="utf-8", errors="ignore")
    for role in PLUGIN_ROLES:
        # hyphenated keys are quoted in the bundle; plain keys are unquoted
        needles = [f'"{role}":', f'{role}:']
        require(any(n in text for n in needles), f"plugin patch missing role mapping for {role}")
    require("pixel-office" in text.lower() or "pixel-office" in text, "plugin file looks wrong")


def check_files():
    for f in ("AGENTS.md", "README.md", "factory/checks.sh", "factory/config.json",
              "infra/dockhand/compose.yml", "docs/credits.md"):
        require((REPO / f).exists(), f"missing required file: {f}")


def main():
    skills = check_skills()
    agents = check_agents()
    check_configs(agents)
    check_plugin()
    check_files()
    for w in warnings:
        print(f"validate: WARN {w}")
    if errors:
        for e in errors:
            print(f"validate: FAIL {e}", file=sys.stderr)
        print(f"validate: {len(errors)} error(s), {len(skills)} skills, {len(agents)} agents", file=sys.stderr)
        return 1
    print(f"validate: OK — {len(skills)} skills, {len(agents)} agents")
    return 0


if __name__ == "__main__":
    sys.exit(main())
