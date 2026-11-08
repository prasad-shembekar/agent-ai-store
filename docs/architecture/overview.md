# Architecture Overview

## Product boundary

Agent AI Store is the discovery, distribution, installation, and execution platform for AI agents. Information OS remains a separate knowledge/context product and system of record for its own documents and permissions.

## Initial architecture: modular monolith

Start with a TypeScript modular monolith and explicit domain boundaries. Deploy the HTTP API and asynchronous execution worker as separate processes when needed, sharing stable contracts and infrastructure adapters. Do not create microservices before independent scaling, security isolation, or deployment ownership requires them.

### Logical layers

1. Experience: marketplace, creator studio, user workspace, developer portal, administration.
2. Edge and identity: API versioning, authentication, authorization, tenant context, rate limits.
3. Domain modules: identity/organizations, marketplace, creator/publishing, registry, installation, commerce, trust/moderation.
4. Execution platform: orchestrator, runtime, tool router, memory adapters, workflow engine, approvals.
5. Infrastructure adapters: PostgreSQL, Redis/queue, object storage, model providers, external tools, telemetry.

## Critical trust boundary

A marketplace listing is metadata. A published package is an immutable, validated artifact. Neither fact alone authorizes execution. Every run must resolve an exact package version, validate installation and entitlement, construct a least-privilege execution context, enforce budgets, and run in an isolated runtime appropriate to the execution mode.

## Runtime modes

- Hosted: platform-controlled isolated execution with policy enforcement and metering.
- Local: user-controlled runtime; verify package provenance and permissions before use. User data should remain local unless the user explicitly configures an external provider or integration.

## Information OS integration

Information OS owns knowledge assets, document permissions, and retrieval. Agent AI Store requests scoped access through explicit APIs and must not copy or bypass that authorization model.

## Evolution criteria

Extract a domain into a separate service only when measurable scaling, isolation, reliability, or independent deployment needs justify the operational cost.
