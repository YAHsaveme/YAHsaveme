<p align="center">
  <img src="assets/hero.svg" alt="Do Viet Hoang — Software Engineer, Backend systems, Full-stack and AI products" width="100%">
</p>

<p align="center">
  <a href="#selected-projects">Projects</a> &nbsp;·&nbsp;
  <a href="#selected-engineering-work">Engineering experience</a> &nbsp;·&nbsp;
  <a href="#technical-experience">Tech stack</a> &nbsp;·&nbsp;
  <a href="#professional-experience">Experience</a> &nbsp;·&nbsp;
  <a href="https://studio.livento.id.vn/studio">LIVENTO</a>
</p>

## About me

I am a software engineering student at FPT University and co-founder of LIVENTO. Most of my work sits where product requirements meet backend services, data and the user interface. I like working on features end to end: understanding the business rule, agreeing on the API contract, implementing the user flow and testing what happens when something goes wrong.

I am particularly interested in distributed systems, data engineering and the practical problems of running AI-powered products.

## Selected projects

<table>
  <tr>
    <td width="50%" valign="top">
      <a href="#livento--ai-livestream-commerce"><img src="assets/livento.svg" alt="LIVENTO — AI livestream commerce" width="100%"></a>
      <p>Co-founder. Platform administration, commerce analytics, merchant studio and backend integration for AI-hosted livestreams.</p>
      <a href="https://studio.livento.id.vn/studio">Product</a> · <a href="#livento--ai-livestream-commerce">Case study</a>
    </td>
    <td width="50%" valign="top">
      <a href="https://github.com/YAHsaveme/ai-livestream-commerce-vn"><img src="assets/runtime.svg" alt="AI Runtime — voice and avatar control" width="100%"></a>
      <p>Real-time Vietnamese AI host architecture with versioned APIs, renderer adapters and a separate media plane.</p>
      <a href="https://github.com/YAHsaveme/ai-livestream-commerce-vn">Source &amp; architecture</a>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="https://github.com/YAHsaveme/FPTUSE_LongevityDiet"><img src="assets/diet.svg" alt="Longevity Diet — distributed .NET application" width="100%"></a>
      <p>Distributed wellness application with secure identity, data provenance, service boundaries and audit history.</p>
      <a href="https://github.com/YAHsaveme/FPTUSE_LongevityDiet">Source</a> · <a href="#longevity-diet-companion">Case study</a>
    </td>
    <td width="50%" valign="top">
      <a href="https://banyan-base-airisers.netlify.app/"><img src="assets/banyan.svg" alt="Banyan Base — interactive 3D mission trainer" width="100%"></a>
      <p>NASA Space Apps team project. Browser-based 3D environments, asset integration and animation.</p>
      <a href="https://banyan-base-airisers.netlify.app/">Play demo</a> · <a href="#banyan-base--nasa-space-apps-challenge">Case study</a>
    </td>
  </tr>
</table>

## LIVENTO at a glance

<p align="center"><img src="assets/evidence.svg" alt="10 selected merged PRs, 23 admin views retained, 425 of 425 visual checks passed, 48 of 48 hosted CI jobs passed" width="100%"></p>

Recorded engineering evidence from selected merged pull requests. These figures describe individual verification runs, not production traffic or revenue.



## Selected engineering work

### LIVENTO — AI livestream commerce

**Co-founder / Software Engineering & System Architecture | 2026**

LIVENTO is a Vietnamese live-commerce product designed to help merchants prepare and operate AI-hosted livestreams. It brings together a merchant studio, an administrative platform, commerce services and a real-time AI runtime. I have worked on both the business-facing application and backend integration, with a substantial focus on platform administration, analytics and session orchestration.

#### Platform administration and business analytics

- Owned frontend work for Platform Admin V2, connecting typed read APIs to revenue, transactions, customer and merchant activity, feedback, support, operational monitoring and audit views.
- Worked on the analytics experience from metric definitions and date-range filters to pagination, asynchronous request handling, loading and error states. Unavailable data stays unavailable rather than appearing as a fabricated zero.
- Kept merchant and administrator sessions separate, restricted customer information in browser views and implemented consent-aware product analytics. Development preview data is isolated from production API traffic.
- Reorganized navigation into seven business-oriented groups while retaining 23 existing admin views. The redesign supports desktop, tablet and mobile navigation, keyboard interaction, light and dark themes and accessible data presentation.

#### Backend and real-time AI integration

- Contributed to Go services coordinating the commerce platform with the AI runtime. Worked on approved speech content, session readiness, authorization and the conditions under which an autonomous session may start.
- Helped implement identity-bound session commands and idempotent retries. In integration testing, a deliberately lost HTTP response could be retried without scheduling a second opening.
- Worked on Facebook Live readiness and lifecycle guards backed by persistent state. The changes separate a prepared session from a session that is actually live, and avoid treating a successful control-plane response as proof of media delivery.
- Maintained cross-repository API and event contracts, including compatibility between the web application, commerce backend and AI runtime. Contributed to payment configuration changes with backward compatibility and disabled-by-default provider settings.

#### Merchant-facing product and frontend delivery

- Delivered mobile-first improvements across the public website and merchant studio, including the LIVO assistant, responsive navigation, product workflows and Facebook preparation screens.
- Worked on the website's media delivery, accessible controls and consistent branding. Preserved existing checkout behavior and business workflows while shipping UI changes independently of backend releases.
- Used regression tests, browser checks, production builds and code review to catch contract drift, layout issues and unintended changes to authentication or payments.

#### Engineering evidence

These are recorded results from merged pull requests under my GitHub account. Test counts describe individual verification runs, not customer usage or production uptime.

| Work | Recorded verification |
| :--- | :--- |
| Commercial analytics dashboard | 142/142 Studio tests and 209/209 API-client tests passed |
| Platform Admin V2 | 279/279 visual scenarios passed, including responsive and accessibility checks |
| Autonomous session start | 48/48 hosted CI jobs passed; real Go-to-runtime HTTP integration tested |
| Mobile-first Studio and LIVO | 14/14 integration tests and 76/76 release UI tests passed |
| Admin navigation and media-order redesign | 23 views preserved; 425/425 visual scenarios passed in documented verification |

The core commerce repositories are private. The [public AI runtime repository](https://github.com/YAHsaveme/ai-livestream-commerce-vn) provides a technical reference for the architecture: a Python/FastAPI control plane, versioned HTTP and WebSocket interfaces, provider adapters and a separate WebRTC/LiveKit media plane. Some self-hosted and live-media paths remain under development; local or simulated test results are not claims of production-scale performance.

### [Longevity Diet Companion](https://github.com/YAHsaveme/FPTUSE_LongevityDiet)

**Full-stack engineering / Academic team project | 2026**

A distributed .NET wellness application for meal planning, dietary preferences, allergy-aware recommendations and habit tracking. My main responsibilities were identity and authentication, profile and onboarding, integration quality and architectural consistency.

- Worked across React/TypeScript, ASP.NET Core services, EF Core and SQL Server. Implemented JWT-based access, rotating refresh sessions, protected routes and account workflows.
- Contributed to catalog and recipe administration, safe soft deletion, immutable composition history, paginated audit records and server-confirmed logout.
- Worked with gRPC, Redis Streams, optional RabbitMQ, Docker Compose and service boundaries documented through architecture decision records and C4-style diagrams.
- Kept recommendation rules and safety constraints separate from AI-generated explanations. The application is a wellness/education project, not a medical device.

A documented [catalog history change](https://github.com/YAHsaveme/FPTUSE_LongevityDiet/pull/84) includes **233 passing .NET tests**. The [session security change](https://github.com/YAHsaveme/FPTUSE_LongevityDiet/pull/83) includes **230 passing .NET tests and 84 passing frontend/Node tests**, covering throttling, token revocation and logout failure handling. These are project verification results from the respective changes.

[Source code and architecture](https://github.com/YAHsaveme/FPTUSE_LongevityDiet) · [Pull requests](https://github.com/YAHsaveme/FPTUSE_LongevityDiet/pulls?q=is%3Apr+author%3AYAHsaveme)

### Waterbus System

**Team project / Integration and pull-request review | 2026**

A waterbus booking and operations system. My work involved reviewing changes to identity, route and sightseeing rules, station/scanner workflows and boarding responsibilities. I focused on keeping business rules consistent across services, checking SQL Server integration tests and coordinating fixes before merging changes.

### Banyan Base — NASA Space Apps Challenge

**Team member, interactive 3D development | 2026**

Contributed to a browser-based junior astronaut mission trainer. My work centered on 3D environments, asset integration, animation and interface refinement using Three.js and GLB models. I gained experience balancing visual quality with browser performance, mobile usability and multilingual game content.

[Project demo](https://banyan-base-airisers.netlify.app/)

---

## Technical experience

| Area | Tools and practices |
| :--- | :--- |
| Languages | C#, Go, Python, TypeScript, JavaScript, SQL |
| Backend | ASP.NET Core, FastAPI, REST, gRPC, WebSockets, API contracts, authentication |
| Frontend | React, Next.js, Vite, SCSS, responsive UI, accessibility |
| Data & messaging | SQL Server, PostgreSQL, EF Core, Redis Streams, RabbitMQ, schema and migration design |
| AI & real-time systems | LLM/TTS/avatar provider integration, LiveKit, WebRTC, session orchestration |
| Delivery & testing | Git, GitHub Actions, Docker Compose, unit and integration tests, Playwright, security scanning, code review |

## Professional experience

**FPT Software Academy — Software Development Intern**

Worked on a coffee franchise management project in an Agile/Scrum team. My work involved React and TypeScript frontend development, integration with backend services and collaboration through a microservices-oriented project structure.

## How I work

I prefer clear business rules and small, reviewable changes. Before merging, I want to know which contracts changed, which tests ran and what remains unverified. For security-sensitive or data-changing work, I pay particular attention to permissions, failure paths, migration safety and retries.

I use AI-assisted development tools where they help, but I treat generated code as code that still needs review, tests and ownership. A passing build is useful; it does not replace an integration test or evidence that a real user can complete the workflow.

I am continuing to deepen my knowledge of backend engineering, database systems and data pipelines, especially the reliability and observability of systems that depend on asynchronous processing.

---

*The public repositories above represent selected work. Some commercial code and project materials remain private.*

