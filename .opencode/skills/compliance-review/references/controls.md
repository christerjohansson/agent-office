# Compliance controls

## 1. Secrets and credentials
- No API keys, access tokens, passwords, private keys, certificates,
  connection strings or session secrets in tracked files.
- Check the diff and every new file for high-entropy strings and familiar
  prefixes (`sk-`, `ghp_`, `gho_`, `ghs_`, `xoxb-`, `AKIA`, `-----BEGIN`).
- Secrets must come from environment variables or a secret store; examples
  only use obvious placeholders and live in `.env.example`.
- No secrets in logs, error messages, PR bodies, issue comments or job files.

## 2. Licenses and attribution
- Prefer MIT, Apache-2.0, BSD-2/3-Clause, ISC for new dependencies; flag
  GPL/AGPL/SSPL/unknown licenses for the approver.
- Copied or adapted code keeps its copyright notice and license notice; note
  it in `docs/credits.md` or the file header.
- Do not paste text or code from a source without a compatible license.
- Record new dependencies in `build.md` with their license.

## 3. Privacy and GDPR
- Collect only personal data the feature needs; do not collect "just in case".
- Do not put names, emails, IP addresses, tokens or user ids into logs unless
  required; if required, limit retention and document it.
- Test data is synthetic; never real customer data.
- Any new external recipient of personal data is called out for the approver.
- Deletion paths remove data from primary storage and derived stores.

## 4. Security baseline (OWASP Top 10 quick pass)
- Broken access control, cryptographic failures, injection, insecure design,
  misconfiguration, vulnerable components, auth failures, integrity failures,
  logging failures, SSRF. See `security-review/references/checklist.md` for
  the detailed list when a `security` reviewer runs.

## 5. Accessibility (UI changes, WCAG 2.2 AA basics)
- Keyboard reachable and operable; visible focus; inputs labelled; errors
  announced; contrast ≥ 4.5:1 body text; meaning not by colour alone;
  `prefers-reduced-motion` respected; targets ≥ 24×24 px.

## 6. Attribution and provenance
- Adapted third-party material names the source and license.
- Generated documentation does not invent authorship or references.

## Severity guide
- **Blocking**: secret committed, license incompatibility, real PII,
  exploitable high-severity security issue, unusable control due to a11y.
- **Non-blocking**: minor logging hygiene, missing attribution for an
  internal snippet, WCAG polish items.
