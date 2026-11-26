# Longevity Diet Companion

**Full-stack engineering · University team project · 2026**

[Profile](README.md) · [Source and architecture](https://github.com/YAHsaveme/FPTUSE_LongevityDiet)

A distributed .NET application for meal planning, dietary preferences, allergy-aware recommendations and wellness tracking. My main responsibilities were identity, authentication, profile and onboarding, integration quality and architectural consistency. I also contributed to catalog administration.

## Identity and session lifecycle

I worked on JWT access, rotating refresh sessions, protected routes and account workflows. One concrete issue was that credential attempts, refresh and revocation shared a rate-limit budget. The related change separated bounded policies and made logout server-confirmed: the UI does not report successful sign-out when refresh-session revocation fails.

[PR #83](https://github.com/YAHsaveme/FPTUSE_LongevityDiet/pull/83) records 230 passing .NET tests and 84 passing frontend/Node tests, including throttling, refresh, revocation and logout failure paths.

## Data integrity and auditability

Recipe changes need to preserve historical composition rather than physically delete associations. I contributed to soft deletion, restoration, immutable composition history and paginated admin readback.

The implementation uses EF Core query filters, explicit restoration paths, append-only snapshots and additive migrations. An imported baseline records existing data rather than claiming to reconstruct historical edits.

[PR #84](https://github.com/YAHsaveme/FPTUSE_LongevityDiet/pull/84) records 233 passing .NET tests. [PR #85](https://github.com/YAHsaveme/FPTUSE_LongevityDiet/pull/85) adds the frontend history experience.

## Distributed application design

The project uses ASP.NET Core, React/TypeScript, EF Core, SQL Server, gRPC, Redis Streams, optional RabbitMQ and Docker Compose. I worked on integration consistency and architecture documentation alongside the team.

The repository distinguishes its current runtime from the target service architecture, including incomplete legacy-data migration work. AI-generated explanations remain subordinate to deterministic dietary constraints. This is a wellness and educational application, not a medical device.

[Browse the source](https://github.com/YAHsaveme/FPTUSE_LongevityDiet) · [Pull requests](https://github.com/YAHsaveme/FPTUSE_LongevityDiet/pulls?q=is%3Apr+author%3AYAHsaveme)

[Return to profile](README.md)
