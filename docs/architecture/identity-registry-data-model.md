# Identity and Registry Data Model

The initial relational model includes:
- User: local account identity and lifecycle.
- AuthIdentity: provider/account mapping for OAuth expansion.
- Session: refresh-token hash, expiry, revocation and usage timestamps.
- Organization and Membership: tenant boundary and explicit role membership.
- CreatorProfile: public creator identity and verification state.
- Agent: stable listing identity and ownership.
- AgentVersion: immutable manifest/artifact reference per semantic version.
- AgentSubmission: review lifecycle for an exact version.
- AgentReview: one review per user and agent.

The database is the source of truth for ownership and lifecycle. Never accept a tenant ID, owner ID or role from an untrusted request body as proof of authorization. Queries must be scoped by the authenticated principal and membership policy.
