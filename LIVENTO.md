# LIVENTO

**Co-founder / Software Engineering · 2026**

[Profile](README.md) · [Product](https://studio.livento.id.vn/studio) · [Public AI runtime](https://github.com/YAHsaveme/ai-livestream-commerce-vn)

LIVENTO helps merchants prepare and operate AI-hosted livestreams. My work spans the platform administration interface, merchant studio and integration between the commerce backend and AI runtime. The core commercial repositories are private.

## Platform administration and analytics

The goal was to give operators a useful view of the business without exposing individual customer records or presenting missing metrics as measured zeroes.

I worked on Admin V2, connecting typed API responses to revenue, transactions, merchant activity, feedback, support, operational monitoring and audit views. My contributions covered date-range filters, pagination, asynchronous requests and explicit loading, empty and failure states. Operator and merchant sessions remain separate, and development preview data is isolated from production transport.

In a subsequent redesign, we reorganized navigation into seven groups while retaining all 23 existing views, their routes, permissions and actions. The interface supports desktop, tablet and mobile layouts, keyboard navigation and light/dark themes.

| Selected PR | Recorded verification |
| :--- | :--- |
| Web #51 — Commercial dashboard | 142 Studio and 209 API-client tests passed |
| Web #68 — Admin V2 | 279/279 visual scenarios passed |
| Web #188 — Navigation redesign | 425/425 visual scenarios passed in documented QA |

## Session orchestration and backend integration

Starting a livestream requires multiple services to agree on session identity, content approval and runtime readiness. An accepted HTTP command does not mean a viewer is already receiving media.

I contributed to Go services that enforce approved speech, authorization and identity-bound start commands. Deterministic command identities support retries. In a controlled Go-to-runtime integration test, the first response was deliberately lost; repeating the request still produced exactly one scheduled opening. Delayed first-live evidence was also covered, without claiming actual Facebook viewer receipt.

Related work covered Facebook lifecycle guards, API and event contracts, and backward-compatible payment configuration. Existing checkout remained independent of new provider capabilities.

API PR #12 recorded 48/48 successful hosted CI jobs. API PRs #11, #24 and #145 cover related changes.

## Merchant studio and web delivery

I contributed mobile-first navigation, the LIVO assistant, public-site media and guided Facebook preparation. One practical constraint was shipping independent UI improvements without breaking existing checkout.

Web PR #134 retained legacy PayOS checkout and recorded 14/14 integration tests and 76/76 release UI tests passing locally. Web PR #113 recorded local build and release checks, including 22/22 public media assets returning HTTP 200. Its historical hosted CI was blocked before execution and is not counted as a hosted pass.

## Public AI runtime architecture

```mermaid
flowchart LR
    Browser -->|HTTP / WebSocket| API[FastAPI control plane]
    API -->|Provider adapter| Renderer[Avatar renderer]
    Renderer --> Media[LiveKit / WebRTC]
    Media -->|Media stream| Browser
```

The public runtime documents a two-plane design: the control API coordinates sessions and providers, while media follows a separate path. This keeps media traffic out of the control API and allows provider adapters to evolve behind defined interfaces. Some self-hosted and live-media paths remain under development.

## Evidence and boundaries

These figures describe individual team verification runs from selected changes under my GitHub account, not revenue, customer adoption or production uptime. AI-assisted development was part of the workflow alongside review and testing.

[Return to profile](README.md)
