# Identity and Registry Data Model

The initial relational model includes User, AuthIdentity, Session, Organization, Membership, CreatorProfile, Agent, AgentVersion, AgentSubmission and AgentReview.

The database is the source of truth for ownership and lifecycle. Never accept a tenant ID, owner ID or role from an untrusted request as proof of authorization. Queries must be scoped by the authenticated principal and membership policy.
