# M1 — Identity & Organization Platform

## Implemented baseline

- User schema, normalized unique email and Argon2id password hashing.
- Registration and login endpoints with generic credential errors.
- Short-lived signed access tokens and opaque refresh tokens.
- Refresh-token hashes at rest, rotation, expiry and logout revocation.
- Verified JWT middleware checks signature, issuer, audience, expiry and live session.
- Organization and membership schema with OWNER, ADMIN, MEMBER and VIEWER roles.
- Organization creation with owner membership in one nested database write.
- Auth identity schema for provider mapping.

## API

- POST /api/v1/auth/register
- POST /api/v1/auth/login
- POST /api/v1/auth/refresh
- POST /api/v1/auth/logout
- POST /api/v1/auth/organizations

## Remaining acceptance work

OAuth callbacks, MFA/TOTP, email verification, invitations, recovery flows, role-management endpoints, rate limits, cookie/CSRF hardening, and PostgreSQL integration/security tests are not included yet. Do not treat M1 as production complete until these are implemented and tested.
