# Longevity Diet Companion

**Full-stack engineering · University team project · 2026**

[Profile](README.md) · [Source and architecture](https://github.com/YAHsaveme/FPTUSE_LongevityDiet)

Longevity Diet Companion is a distributed .NET application for meal planning, dietary preferences, allergy-aware recommendations and wellness tracking. My primary responsibilities were identity, profile and onboarding, integration quality and architectural consistency. I also contributed to catalog administration.

<picture><source media="(prefers-reduced-motion: reduce)" srcset="assets/engineering-longevity-still.svg"><img src="assets/engineering-longevity.svg" width="100%" alt="Conceptual Longevity Diet service integration"></picture>

## Session security

I worked on JWT access, rotating refresh sessions, protected routes and account workflows.

The session-security PR addressed a shared rate-limit budget for credential attempts, refresh requests and revocation. A burst of login traffic could interfere with an otherwise legitimate refresh or logout.

The related change separated bounded rate-limit policies and made logout depend on server-confirmed revocation. If revocation fails, the interface must not tell the user that sign-out succeeded.

[PR #83](https://github.com/YAHsaveme/FPTUSE_LongevityDiet/pull/83) records 230 passing .NET tests and 84 passing frontend/Node tests. The verification includes throttling, refresh, revocation and logout failure paths.

## Catalog history and data integrity

A recipe's ingredient and allergen associations change over time. Physically deleting an association would remove part of the record of those changes.

I contributed to an archive-and-restore approach, using EF Core query filters for normal reads and explicit paths for restoring existing associations. Recipe revisions retain composition history through append-only snapshots. Additive migrations preserve existing rows and record an imported baseline rather than inventing earlier historical edits.

[PR #84](https://github.com/YAHsaveme/FPTUSE_LongevityDiet/pull/84) records 233 passing .NET tests, including archive, restore and immutability checks. [PR #85](https://github.com/YAHsaveme/FPTUSE_LongevityDiet/pull/85) adds a paginated, read-only administration view for the history.

## Account administration

I contributed to role-restricted member management, soft disable/enable, session revocation and append-only audit records. [Evidence](https://github.com/YAHsaveme/FPTUSE_LongevityDiet/pull/87).

## System design

The project uses ASP.NET Core, React/TypeScript, EF Core and SQL Server, with gRPC, Redis Streams, optional RabbitMQ and Docker Compose. I worked on integration consistency and architecture documentation with the team.

The repository distinguishes its current runtime from the target architecture, including incomplete legacy-data migration work. AI-generated explanations remain subordinate to deterministic dietary constraints. The application is intended for wellness and education, not medical diagnosis.

[Browse source and architecture](https://github.com/YAHsaveme/FPTUSE_LongevityDiet) · [Pull requests](https://github.com/YAHsaveme/FPTUSE_LongevityDiet/pulls?q=is%3Apr+author%3AYAHsaveme)

[Return to profile](README.md)
