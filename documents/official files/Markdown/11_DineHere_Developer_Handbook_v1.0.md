# DineHere — Developer Engineering Handbook

**DH-11 | v1.0 | 4 December 2026 | Draft specification; proposed**

**Better dining starts here.** · dinehere.rw

Responsible function: Engineering (proposed).

## Introduction

Defines how the team should build, review, test and maintain DineHere. The repository layout, commands and CI gates are a proposed standard; the actual repository and package scripts have not been initialized or tested.

## Document map

- 01 Repository and workspace
- 02 Local development and configuration
- 03 Coding and domain standards
- 04 Git workflow and review
- 05 CI/CD and release workflow
- 06 Development workflow and definition of done

# 01 Repository and workspace
```text
dinehere/
  apps/customer/           # public menu + guest checkout
  apps/business/           # restaurant dashboard
  apps/staff/              # waiter, kitchen, cashier
  apps/admin/              # platform operations
  packages/design-system/  # approved tokens + components
  packages/contracts/      # API types + validation schemas
  packages/domain/         # shared pure domain logic
  packages/i18n/           # locale dictionaries
  services/api/           # authorization + domain orchestration
  services/worker/        # outbox processing + adapters
  supabase/migrations/    # versioned SQL if selected
  supabase/tests/         # policy and database tests
  tests/e2e/              # cross-workspace journeys
  docs/                   # DH-01 through DH-15 + ADRs
  assets/brand/           # approved assets only
  .github/workflows/      # CI and controlled deployment
```
Use a small shared workspace with pinned Node LTS, package manager and TypeScript settings selected in ADR. Keep application routes distinct but share UI primitives, schemas and currency/date utilities. Avoid importing privileged service code into browser bundles. Backend modules own their repositories and transaction boundaries; do not put all logic in components or generic utility files. Prefer modular monolith and shared contracts over premature services.

# 02 Local development and configuration
| Step | Expected action / verification |
|---|---|
| 1. Clone and install | Clone approved repo, use pinned runtime, install locked dependencies |
| 2. Configure local env | Copy .env.example; use local synthetic credentials; never commit secrets |
| 3. Start dependencies | Local PostgreSQL/auth stack if chosen; apply migrations to empty database |
| 4. Seed fixtures | Two tenants, two branches, roles, published menu, invalid QR, test customer; visibly synthetic |
| 5. Start apps | Workspace scripts dev:customer, dev:business, dev:staff, dev:admin proposed |
| 6. Verify | typecheck, lint, unit, db-policy and e2e scripts; no real provider sends |

Example proposed commands: `npm ci`, `npm run db:reset:local`, `npm run dev`, `npm run typecheck`, `npm run lint`, `npm test`, `npm run test:e2e`. Actual scripts must be implemented and documented. Public VITE_ variables may contain only non-secret URL/anon public key intended for browser use. Server credentials, provider secrets and database connection strings use secure secret manager. Environment-specific allowlists and callback URLs. Never run destructive reset against staging/production.

# 03 Coding and domain standards
| Topic | Rule |
|---|---|
| TypeScript | strict mode; validate boundary inputs at runtime; avoid any and unchecked casts |
| React | Small components, hooks for state orchestration; pure domain functions; no state mutation |
| Data fetching | Explicit loading/empty/error/stale; scoped cache keys; invalidate on authoritative events |
| Money | Integer minor units / currency; no float arithmetic, canonical server totals |
| Dates | UTC ISO timestamps, timezone-aware display/scheduling, explicit locale |
| Authorization | Every protected backend action checks live resource scope and grant |
| Transactions | Atomic domain mutation + outbox; use idempotency for retryable operations |
| Error handling | Typed code, safe user message, correlation ID; no secrets in exceptions |
| Accessibility | Approved type/color tokens, semantic controls, labels and focus, keyboard tests |
| Logging | Structured, sanitized; no raw tokens, addresses, payment credentials or fake metrics |

Use stable semantic component and permission names. Keep schemas and test fixtures consistent with DH-07/DH-10. Prefer explicit domain types (OrderState, FulfillmentMode, PaymentState) rather than stringly-typed objects. No TODO that bypasses safety gates; unimplemented features return explicit unavailable state. Never seed fabricated dashboards in production.

# 04 Git workflow and review
**Workflow:** Issue + requirement → Feature branch → Local checks → Pull request → CI + review → Merge
Main protected; short-lived feature branches (`feat/DH-01-FR-022-context`, `fix/...`). PR includes scope, requirement IDs, acceptance criteria, screenshots where UI, migration impact, security/privacy concerns, tests, rollback and known limitations. At least one reviewer for routine changes; require second/owner review for authorization, migrations, payment, secrets or deployment changes. Avoid giant unrelated PRs. Never edit applied migration; add corrective migration. Release version and changelog record user-facing and breaking changes.

# 05 CI/CD and release workflow
| Gate | Automated / human action |
|---|---|
| Static | Format/lint, typecheck, dependency and secret scan, license review |
| Unit | Domain calculations, state machine, mode/context, eligibility |
| DB | Fresh migration and upgrade path, RLS negative tests, concurrent mutations |
| Integration | API contracts, mock/provider sandbox, signed webhook, retries |
| UI | E2E guest order, staff queue, permissions, accessibility, mobile snapshot |
| Staging | Deploy isolated environment; synthetic smoke, performance test, restore/rollback readiness |
| Production | Manual approval, verified legal gates, backup, migration plan, canary/pilot flag, monitoring |

Do not auto-deploy a destructive migration. Use expand/backfill/contract, verify locks and post-deploy data checks. Rollback frontend independently where backward compatible; database forward-fix or tested restore, not careless down migration. Use feature flags to isolate unready modules. Record release ID, commit, migration version, actor, timestamp, incident contacts and verification results.

# 06 Development workflow and definition of done
Every issue has user story, PRD ID, expected behavior, non-happy paths, permissions, data impact, observable outcome and test evidence. For example FR-025: as waiter, open a session for a table; database prevents parallel live sessions, join credentials scoped, old credentials revoked, close audited. Implementation includes API, DB constraints, UI states, tests and docs. Done means merged, tested, reviewed, staged, accepted by owner and releasable under approved gates; not just generated code.

Maintain ADRs, API compatibility notes, schema dictionary, test catalog, known issues, support runbooks and changelog. Keep secrets out of code/chat/screenshots. Do not copy customer data into development. Document AI-assisted code review and test generated logic independently. Engineering decisions in this handbook are proposed; finalize runtime versions and commands when repository is initialized.

---
DineHere | Better dining starts here. | Controlled draft
