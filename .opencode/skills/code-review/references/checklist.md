# Code review checklist

## Spec axis

- [ ] Every acceptance criterion in `spec.md` is implemented and observable.
- [ ] Nothing outside the stated scope was changed (no drive-by refactors).
- [ ] Out-of-scope items stayed out.
- [ ] Public interfaces, CLI flags, routes and file formats match the spec.
- [ ] For bug fixes: the original failure is now impossible and a regression
      test reproduces it.

## Standards axis

- [ ] Change is the smallest that solves the problem; no dead or debug code.
- [ ] Names match the domain vocabulary in the spec and surrounding code.
- [ ] Functions and modules have one clear responsibility; deep modules, thin
      interfaces; no copy-paste of the same logic.
- [ ] Errors are handled at the right layer; failure paths are not silent.
- [ ] Input validation happens at the boundary; output is encoded for its
      context.
- [ ] No secrets, credentials, personal data or tokens in code or tests.
- [ ] Tests: meaningful assertions, failure paths covered, deterministic, no
      sleeps or network, not weakened or skipped to pass.
- [ ] No unnecessary dependency; new dependency is justified and
      permissively licensed.
- [ ] Docs/AGENTS.md updated if behaviour or commands changed.
- [ ] Protected paths untouched: `factory/**`, `.opencode/**`, `.github/**`.
