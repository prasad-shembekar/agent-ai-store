# M1 — Identity & Organization Platform

## Implemented baseline
- User account schema with normalized unique email and password hash storage.
- Argon2id password hashing and verification.
- Registration and login endpoints with generic credential errors.
- Short-lived signed access tokens and opaque refresh tokens.
- Refresh-token hashing at rest, rotation, expiry and logout revocation.
- Organization and membership schema with OWNER, ADMIN, MEMBER and VIEWER roles.
- Organization creation with owner membership in one database transaction.
- Auth identity schema for external identity provider expansion.

## API
- POST /api/v1/auth/register
- POST /api/v1/auth/login
- POST /api/v1/auth/refresh
- POST /api/v1/auth/logout
- POST /api/v1/auth/organizations

## Not production complete
The current route code has a temporary x-internal-user-id identity bridge for organization and registry writes. It is unsafe for public deployment. Verified JWT middleware, role-based authorization, OAuth callbacks, MFA, email verification, invitations, recovery flows, abuse controls and integration tests remain required acceptance items.
