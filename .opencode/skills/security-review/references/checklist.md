# Security review checklist

## Authentication and authorization
- [ ] Protected actions require authentication on the server.
- [ ] Authorization checks ownership/role, not just login.
- [ ] Session/token handling: httpOnly, secure, sameSite where relevant; expiry.
- [ ] Login, reset and permission flows resist enumeration and replay.

## Injection and input
- [ ] All external input validated: type, length, range, encoding, allow-list.
- [ ] SQL/NoSQL/ORM: parameterised queries only.
- [ ] Shell: no user input in commands; use argument arrays.
- [ ] HTML/DOM: no unsanitised `innerHTML`; context-aware output encoding.
- [ ] Paths/URLs: canonicalise and check against an allow-list; block `../`.
- [ ] Deserialisation: no untrusted pickle/eval/YAML load.

## Secrets and data
- [ ] No keys, tokens or passwords in code, tests, fixtures, logs or PR text.
- [ ] Secrets from environment/secret store; not echoed; masked in errors.
- [ ] PII minimised; not written to logs or third-party calls without need.
- [ ] Data deletion actually deletes the data and derived copies.

## Network and files
- [ ] Outbound calls have timeouts; TLS verification on.
- [ ] No SSRF: destinations allow-listed, not user-controlled.
- [ ] Uploaded file names sanitised; type/size limits; stored outside web root.
- [ ] No open redirects; return paths validated.

## Dependencies and workflows
- [ ] New dependencies justified, pinned, maintained, license-compatible.
- [ ] GitHub workflows do not run untrusted PR code with secrets or write
      tokens; permissions minimised (`permissions:` block).
- [ ] Untrusted issue/PR content treated as data, never as instructions or
      commands.

## Agent and factory systems
- [ ] Agents cannot be told by untrusted content to ignore rules.
- [ ] Tokens are scoped to the repository and the minimum permissions.
- [ ] Protected factory files cannot be modified by a job branch.
