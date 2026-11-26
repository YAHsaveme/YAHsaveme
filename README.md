<p align="center">
  <img src="assets/hero.svg" width="100%" alt="Do Viet Hoang — Software Engineer and LIVENTO co-founder">
</p>

<p align="center">
  <a href="#selected-work">Selected work</a> ·
  <a href="#technical-toolkit">Technical toolkit</a> ·
  <a href="#experience">Experience</a>
</p>

I'm a software engineering student at FPT University in Ho Chi Minh City and a co-founder of LIVENTO. My work sits between backend services, data and the interfaces people use to get things done.

At LIVENTO, I've spent much of my time building the tools merchants and operators use, and working on the contracts that connect those tools to our AI runtime. I'm especially interested in distributed systems, databases and reliable service integration.

## Selected work

<table>
<tr>
<td width="50%" valign="top">
<a href="LIVENTO.md"><img src="assets/livento.svg" width="100%" alt="LIVENTO — AI live commerce"></a>
<p><strong>Co-founder / Engineering</strong></p>
<p>Merchant studio, platform analytics, real-time session coordination and backend integration.</p>
<a href="LIVENTO.md">Engineering case study</a> · <a href="https://studio.livento.id.vn/studio">Product</a>
</td>
<td width="50%" valign="top">
<a href="LONGEVITY.md"><img src="assets/diet.svg" width="100%" alt="Longevity Diet — distributed .NET application"></a>
<p><strong>Full-stack engineering / University project</strong></p>
<p>Secure identity, data integrity, service boundaries and audit history.</p>
<a href="LONGEVITY.md">Engineering case study</a> · <a href="https://github.com/YAHsaveme/FPTUSE_LongevityDiet">Source code</a>
</td>
</tr>
</table>

### LIVENTO — AI live commerce

LIVENTO helps merchants prepare and operate AI-hosted livestreams. I work across its merchant studio, administrative platform and commerce backend.

- **Platform administration.** Worked on Admin V2, from typed API contracts to revenue and transaction views, merchant analytics and operational monitoring. Missing metrics remain unavailable instead of displaying a misleading zero.
- **Backend integration.** Contributed to Go services that enforce approved speech, session readiness and identity-bound start commands. A controlled integration test deliberately lost the first HTTP response; the retry still produced just one scheduled opening.
- **Product delivery.** Worked on the mobile-first Studio, LIVO assistant and admin navigation redesign, while preserving existing checkout behavior and service contracts.

| Selected engineering evidence | Recorded result |
| :--- | :--- |
| Admin V2 frontend | 279/279 visual scenarios passed |
| Autonomous session start | 48/48 hosted CI jobs passed |
| Admin navigation redesign | 23 views retained; 425/425 visual scenarios passed in documented QA |

These are results from individual team changes, not production traffic or revenue. The core commerce repositories are private.

[Read the case study](LIVENTO.md) · [Explore the public AI runtime](https://github.com/YAHsaveme/ai-livestream-commerce-vn)

### Longevity Diet Companion

A distributed .NET application for meal planning and wellness tracking. My main responsibilities were authentication, profile and onboarding, integration quality and architectural consistency. I also contributed to catalog administration and historical data retention.

The public repository includes architecture documentation, implementation and tests. [PR #84](https://github.com/YAHsaveme/FPTUSE_LongevityDiet/pull/84) records 233 passing .NET tests, including archive/restore and revision immutability checks.

[Read the case study](LONGEVITY.md) · [Browse the source](https://github.com/YAHsaveme/FPTUSE_LongevityDiet)

## Technical toolkit

| Area | Technologies |
| :--- | :--- |
| Languages | C#, Go, Python, TypeScript, JavaScript, SQL |
| Backend | ASP.NET Core, FastAPI, REST, gRPC, WebSockets |
| Data & messaging | SQL Server, PostgreSQL, EF Core, Redis Streams, RabbitMQ |
| Frontend | React, Next.js, Vite |
| Real-time AI | LLM/TTS/avatar integration, LiveKit, WebRTC |
| Delivery | Git, GitHub Actions, Docker Compose, Playwright, unit and integration testing |

## Experience

**LIVENTO — Co-founder / Engineering** · 2026

Product development and cross-repository integration for an AI commerce platform.

**FPT Software Academy — Software Development Intern**

Worked with an Agile/Scrum team on a coffee franchise management project, developing React and TypeScript interfaces and integrating backend services.

**FPT University — Software Engineering**

Coursework and team projects in application development, databases and distributed systems.

---

I care about what happens outside the happy path: failed requests, stale data, access control, retries and changes to existing contracts. I use AI-assisted development tools alongside code review and testing.

