<p align="center"><img src="assets/hero.svg" width="100%" alt="Do Viet Hoang — Software Engineer, co-founder at LIVENTO"></p>

<p align="center">
  <a href="#selected-work">Work</a> &nbsp;·&nbsp;
  <a href="#technical-background">Technology</a> &nbsp;·&nbsp;
  <a href="#experience">Experience</a> &nbsp;·&nbsp;
  <a href="https://github.com/YAHsaveme?tab=repositories">Repositories</a>
</p>

I'm a software engineering student at FPT University and a co-founder of LIVENTO, an AI live commerce product based in Vietnam.

At LIVENTO, I work on the software behind a livestream: the merchant studio, the platform's administrative tools, and the services that coordinate a session with our AI runtime. I have a particular interest in backend engineering, databases and distributed systems. Much of what I've learned has come from working through integration problems in a real team codebase.

## Selected work

<table>
<tr>
<td width="50%" valign="top">
<a href="LIVENTO.md"><img src="assets/livento.svg" width="100%" alt="LIVENTO — illustrative dashboard artwork"></a>
<strong>LIVENTO</strong><br>
Co-founder / Engineering<br><br>
An AI live commerce platform for merchants. My work covers platform analytics, session orchestration and the web applications that support those workflows.<br><br>
<a href="LIVENTO.md">Engineering case study</a> · <a href="https://studio.livento.id.vn/studio">Product</a>
</td>
<td width="50%" valign="top">
<a href="LONGEVITY.md"><img src="assets/diet.svg" width="100%" alt="Longevity Diet — conceptual service diagram"></a>
<strong>Longevity Diet Companion</strong><br>
Full-stack engineering / University project<br><br>
A distributed .NET application for meal planning and wellness tracking, with an emphasis on identity and data integrity.<br><br>
<a href="LONGEVITY.md">Engineering case study</a> · <a href="https://github.com/YAHsaveme/FPTUSE_LongevityDiet">Source</a>
</td>
</tr>
</table>

### LIVENTO

**Platform administration.** I worked on Admin V2, connecting revenue, transaction, merchant and operational data to the administrative interface. One detail I paid attention to was how the system handles missing metrics: if the backend cannot supply a value, the UI must not imply that the value is zero. I also worked on pagination, date filters, request ordering and isolation between operator and merchant sessions.

**Session orchestration.** On the backend, I contributed to Go services for approved speech, runtime readiness and identity-bound start commands. We tested a failure where the first HTTP response was lost. The retry had to preserve the original command identity and schedule only one opening.

**Product delivery.** My frontend work includes mobile-first Studio changes, the LIVO assistant and administrative navigation. In one redesign we kept all 23 existing admin views and their permissions while reorganizing the interface. The work also required keeping existing checkout behavior compatible with the backend.

| Selected change | Recorded QA result |
| :--- | :--- |
| Admin V2 | 279/279 visual scenarios |
| Autonomous session start | 48/48 hosted CI jobs |
| Admin navigation redesign | 425/425 visual scenarios |

These figures are from individual team verification runs recorded in merged PRs. The commercial repositories are private; the public [AI runtime repository](https://github.com/YAHsaveme/ai-livestream-commerce-vn) documents part of the underlying architecture.

[More about my work at LIVENTO](LIVENTO.md)

### Longevity Diet Companion

My primary responsibility was identity, profile and onboarding, together with integration quality. I also worked on catalog administration and historical data retention.

For example, removing a recipe ingredient association should not erase its history. The catalog changes preserve old composition revisions, support restoration and restrict what normal reads can return. [PR #84](https://github.com/YAHsaveme/FPTUSE_LongevityDiet/pull/84) documents 233 passing .NET tests for the corresponding change, including archive/restore and immutability checks.

[Technical case study](LONGEVITY.md) · [Public repository](https://github.com/YAHsaveme/FPTUSE_LongevityDiet)

<img src="assets/divider.svg" width="100%" alt="">

## Technical background

<img src="assets/toolkit.svg" width="100%" alt="Go, C#, Python, TypeScript, SQL, Docker, React and Git">

| Area | Tools and concepts I've worked with |
| :--- | :--- |
| Backend | Go, C#, ASP.NET Core, Python, FastAPI, REST, gRPC, WebSockets |
| Data | SQL Server, PostgreSQL, EF Core, Redis Streams, RabbitMQ |
| Frontend | TypeScript, JavaScript, React, Next.js, Vite |
| Real-time AI | LLM/TTS/avatar integration, LiveKit, WebRTC |
| Delivery | Git, GitHub Actions, Docker Compose, Playwright, unit and integration testing |

## Experience

**LIVENTO · Co-founder / Engineering** — 2026

Product development and integration across the web, commerce backend and AI runtime.

**FPT Software Academy · Software Development Intern**

Worked with an Agile/Scrum team on a coffee franchise management project. My work involved React, TypeScript and integration with backend services.

**FPT University · Software Engineering**

Coursework and team projects in application development, databases and distributed systems.

<img src="assets/divider.svg" width="100%" alt="">

<sub>Do Viet Hoang · Ho Chi Minh City, Vietnam · <a href="https://github.com/YAHsaveme">GitHub</a></sub>
