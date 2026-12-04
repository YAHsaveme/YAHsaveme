# Engineering review guide

[Return to profile](README.md) · [LIVENTO case study](LIVENTO.md) · [Longevity Diet case study](LONGEVITY.md)

This guide helps a reviewer trace my contributions to the original code, run documented checks, and distinguish recorded verification from production claims. All linked contributions below were merged under YAHsaveme. Team results are attributed to the team; my role included engineering coordination, integration, review and validation.

## 1. Explore the product and source

- LIVENTO: [public product site](https://studio.livento.id.vn/) · [merchant Studio](https://studio.livento.id.vn/studio) · [public product video](https://github.com/user-attachments/assets/75063e54-f866-46cd-b660-d720fcaa2b71).
- Source: [Go backend](https://github.com/YAHsaveme/Livento-API) · [React/TypeScript frontend](https://github.com/YAHsaveme/Livento-Web) · [original AI Runtime](https://github.com/justHman/ai-livestream-commerce-vn).
- Longevity Diet Companion: [source, architecture and setup](https://github.com/YAHsaveme/FPTUSE_LongevityDiet).

The product video is published by the LIVENTO team, not a newly recorded acceptance test.

## 2. Review selected engineering contributions

| Area | What to inspect | Verified scope |
| --- | --- | --- |
| Session orchestration | [Go producer](https://github.com/YAHsaveme/Livento-API/pull/12) and [Python runtime](https://github.com/justHman/ai-livestream-commerce-vn/pull/66) | One scheduled opening after a controlled lost-response retry; readiness and correlated media evidence. Not a real Facebook viewer receipt. |
| Release integration | [Infrastructure and release candidate](https://github.com/YAHsaveme/Livento-API/pull/217) | Terraform/AWS configuration, image automation integration; documented outstanding IaC findings and release gates. |
| Dependency security | [Go/OpenTelemetry](https://github.com/YAHsaveme/Livento-API/pull/216) | Linux workspace build and module validation across 15 modules; Docker image build and targeted database tests. Not a system-wide clean security audit. |
| Reporting | [PostgreSQL replay](https://github.com/YAHsaveme/Livento-API/pull/224) | Historical replay of 21 reporting projections, local revenue/funnel benchmarks. No production latency claim. |
| Admin interface | [Analytics integration](https://github.com/YAHsaveme/Livento-Web/pull/68) and [navigation](https://github.com/YAHsaveme/Livento-Web/pull/188) | Preserved 23 views, permissions and actions; documented frontend QA. |
| Account security | [Rate limiting and logout](https://github.com/YAHsaveme/FPTUSE_LongevityDiet/pull/83) and [account management](https://github.com/YAHsaveme/FPTUSE_LongevityDiet/pull/87) | Separate session rate limits, server-confirmed revocation, role-restricted account changes and audit. |
| Data integrity | [Recipe composition history](https://github.com/YAHsaveme/FPTUSE_LongevityDiet/pull/84) | EF Core archive/restore and append-only historical snapshots. |

## 3. Reproduce selected checks

Run commands in their respective repository roots, on a development machine with the required toolchain. Read the current repository instructions before running them. These are existing documented commands or package scripts, not a claim that this portfolio update reran all four product test suites.

### Livento API

Start with the [local development guide](https://github.com/YAHsaveme/Livento-API#local-development), [service catalog](https://github.com/YAHsaveme/Livento-API/blob/main/docs/architecture/service-catalog.md) and [contribution guide](https://github.com/YAHsaveme/Livento-API/blob/main/CONTRIBUTING.md). Use the Go version in the workspace, Python 3 and PowerShell 7 for the documented verification gate.

```powershell
python scripts/verify-repository-structure.py
./scripts/Test-Repository.ps1
```

Use a disposable database and local configuration for integration checks; never run production migrations or commit credentials.

### Livento Web

Use Node.js 24 and npm. The [local run guide](https://github.com/YAHsaveme/Livento-Web#run-locally) describes the frontend startup and the companion API for authenticated workflows. The root [package scripts](https://github.com/YAHsaveme/Livento-Web/blob/main/package.json) define:

```sh
npm run setup
npm run typecheck
npm test
npm run build
```

For the Studio development server, run `npm run dev`. The public product video above provides a faster way to review the user journey without setting up the entire system.

### AI Runtime (original repository)

Follow the [offline quick start](https://github.com/justHman/ai-livestream-commerce-vn#quick-start-offline). It documents mock rendering, tone TTS, disabled LLM and Director, and development environment settings. With those settings:

```powershell
uv sync --extra test
uv run pytest tests/ci/ -q
```

This offline path does not require a cloud avatar key. It is not a real media-stream or GPU benchmark.

### Longevity Diet Companion

Follow the [installation guide](https://github.com/YAHsaveme/FPTUSE_LongevityDiet#installation-guide) and [local configuration](https://github.com/YAHsaveme/FPTUSE_LongevityDiet#local-development-configuration). Use the documented .NET/Visual Studio and Docker environment.

```powershell
dotnet restore
dotnet build .\LongevityDiet.sln
dotnet test .\LongevityDiet.sln --no-build
```

See [Build and test](https://github.com/YAHsaveme/FPTUSE_LongevityDiet#build-and-test) for frontend and browser E2E checks. The graded deployment is local Docker Compose; the target architecture migration is not complete.

## 4. Portfolio rendering and maintenance

The profile graphics are generated with a reproducible Node.js SVG builder. The [build script](design/build-assets.mjs) and [browser check](design/check-assets.mjs) are available for review. Chrome and Microsoft Edge local embedding checks passed: SVG text bounds, image loading, visible motion, stable final frame, static reduced-motion fallback and 390px viewport image bounds. Browser QA here checks the graphics, not application code quality or all GitHub clients.

[Return to profile](README.md)
