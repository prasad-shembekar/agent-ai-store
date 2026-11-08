# M2 — Agent Registry & Package Management

## Implemented baseline

- Strict versioned manifest validation.
- Capability and permission consistency checks.
- Semantic version format validation and entrypoint path traversal checks.
- Agent ownership and slug uniqueness.
- Immutable version records keyed by agent and semantic version.
- Artifact SHA-256 digest and signature metadata fields.
- Runtime target declaration (hosted, local, either).
- Version submission workflow and initial status transitions.
- Public version listing limited to published agents.

## API

- POST /api/v1/agents
- POST /api/v1/agents/:agentId/versions
- GET /api/v1/agents/:agentId/versions
- POST /api/v1/agents/:agentId/versions/:version/submissions

## Remaining acceptance work

Artifact upload/storage, server-side digest verification, signature verification and key rotation, dependency scanning, moderation decisions, immutable-release database enforcement, revocation, audit trails and integration tests remain outstanding. Do not treat M2 as production complete until these controls are implemented.
