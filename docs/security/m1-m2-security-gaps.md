# M1/M2 Security Gates — Outstanding

Do not expose public write endpoints until all P0 items are closed.

- [ ] Add role-based authorization and tenant-scoped access for every organization and agent query.
- [ ] Add email verification and account recovery.
- [ ] Add MFA enrollment, TOTP challenge, recovery codes and step-up authentication.
- [ ] Implement OAuth authorization-code flow with PKCE, state and nonce validation.
- [ ] Add login, registration and refresh rate limits and abuse telemetry.
- [ ] Protect refresh-token transport with secure, HttpOnly, SameSite cookies or equivalent; add CSRF protection if cookies are used.
- [ ] Verify uploaded artifact bytes against the declared digest.
- [ ] Implement Ed25519 signature verification with trusted publisher keys and rotation.
- [ ] Add artifact ingestion, quarantine, archive-bomb/path traversal protection and malware scanning.
- [ ] Enforce immutable published versions and controlled moderation transitions transactionally.
- [ ] Add audit events for identity, organization, registry and moderation actions.
- [ ] Add PostgreSQL integration tests and authorization-negative tests.
