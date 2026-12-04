# LIVENTO

**Co-founder, Software Architecture & Engineering · Jun 2026–Present**

[Profile](README.md) · [Product](https://studio.livento.id.vn/studio) · [Public AI runtime](https://github.com/justHman/ai-livestream-commerce-vn)

LIVENTO helps merchants prepare and operate AI-hosted livestreams. The work I've been involved in spans the merchant studio, the platform administration interface and integration between the commerce backend and the AI runtime.

The public commerce repositories are available as [Backend](https://github.com/YAHsaveme/Livento-API), [Frontend](https://github.com/YAHsaveme/Livento-Web) and [AI Runtime](https://github.com/justHman/ai-livestream-commerce-vn). This page describes selected contributions without publishing merchant records or internal configuration.


<picture><source media="(prefers-reduced-motion: reduce)" srcset="assets/engineering-livento-still.svg"><img src="assets/engineering-livento.svg" width="100%" alt="Conceptual LIVENTO service orchestration"></picture>

## Infrastructure and release integration

I coordinated release integration across Terraform-managed AWS configuration, Docker and GitHub Actions container image automation. A separate upgrade aligned the Go toolchain and OpenTelemetry dependencies across 15 modules; Linux builds, module checks, a Docker image build and targeted PostgreSQL regression tests verified the change.

Evidence: [Release integration](https://github.com/YAHsaveme/Livento-API/pull/217) and [Toolchain upgrade](https://github.com/YAHsaveme/Livento-API/pull/216). These are integration contributions; production cluster administration and remediation of all IaC findings are not claimed.

## Reporting and data consistency

I contributed to historical PostgreSQL migration replay covering 21 reporting projections. Local fixed-budget benchmarks recorded 2.17 seconds for revenue and 0.54 seconds for funnel reporting. These are not production latency or a measured before/after improvement.

Evidence: [Historical projection verification](https://github.com/YAHsaveme/Livento-API/pull/224).

## Platform administration

The administrative interface needed to show useful business metrics without exposing customer records. Revenue figures also needed consistent date ranges and a clear distinction between missing data and zero.

I worked on Admin V2, connecting typed read APIs to revenue, transactions, merchant and customer analytics, feedback, support and operational views. The frontend work included date-range filters, pagination, loading and failure states, and safeguards against an older response replacing a more recent request.

Operator credentials remain separate from merchant sessions. The interface uses aggregate information rather than exposing individual customer records. Development preview data is also kept separate from production API traffic.

A later redesign grouped navigation into seven business areas. We retained all 23 existing administrative views, their permissions and actions, and adapted the navigation for desktop, tablet and mobile. The documented QA covered themes, keyboard interaction, responsiveness and failure states.

| Change | Recorded verification |
| :--- | :--- |
| Commercial dashboard — Web PR #51 | 142 Studio and 209 API-client tests passed |
| Platform Admin V2 — Web PR #68 | 279/279 visual scenarios passed |
| Admin navigation — Web PR #188 | 425/425 visual scenarios passed in documented QA |

## Making livestream startup safe to retry

An AI livestream is coordinated across multiple services. A response accepting a start command is not evidence that a viewer is already receiving the stream.

I contributed to the Go integration services for approved speech, session readiness and identity-bound startup. The command must belong to the correct session and runtime generation, and the content and dependencies must be ready.

A controlled integration test deliberately lost the first HTTP response. The retry had to reuse the same command identity, and the runtime had to schedule exactly one opening. The test covered delayed first-live evidence too, although it did not establish actual Facebook viewer receipt.

[API session orchestration](https://github.com/YAHsaveme/Livento-API/pull/12) and [runtime integration](https://github.com/justHman/ai-livestream-commerce-vn/pull/66) document the controlled verification.

## Merchant studio and compatibility

The merchant-facing changes included mobile-first navigation, the LIVO assistant, guided Facebook preparation and public-site media delivery.

A practical constraint was that the interface needed to improve without breaking the existing commerce backend. The mobile-first change retained legacy PayOS checkout rather than coupling the UI release to new payment capabilities. Related API configuration work left payment providers disabled until explicitly configured.

Web PR #134 recorded 14/14 integration tests and 76/76 release UI tests passing locally. Web PR #113 recorded successful local release checks and 22/22 tracked media assets returning HTTP 200. Its hosted CI was blocked before execution, so that run is not counted as a hosted pass.

## AI runtime: control and media

The public AI runtime repository describes a two-plane architecture:

```mermaid
flowchart LR
    B[Browser] -->|HTTP and WebSocket| A[FastAPI control plane]
    A -->|Provider adapter| R[Avatar renderer]
    R --> M[LiveKit / WebRTC]
    M -->|Media stream| B
```

The control API coordinates session lifecycle and provider operations. The media follows a separate path rather than passing through the control API. That distinction matters when reasoning about readiness, retries and whether a user is actually receiving media.

Some self-hosted and live-media paths remain under development. The [public repository](https://github.com/justHman/ai-livestream-commerce-vn) describes these boundaries.

## Verification notes

The figures above are recorded results from selected team changes under my GitHub account. They are not estimates of customer adoption, uptime or revenue. The development workflow included AI-assisted tools, code review and testing. PR ownership and team QA do not establish individual authorship of every implementation detail.

[Return to profile](README.md)
