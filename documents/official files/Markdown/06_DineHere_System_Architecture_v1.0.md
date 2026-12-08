# DineHere — Master System Architecture Document

**DH-06 | v1.0 | 4 December 2026 | Draft specification; proposed**

**Better dining starts here.** · dinehere.rw

Responsible function: Architecture (proposed).

## Introduction

Proposes a modular, multi-tenant platform architecture with deterministic domain services and a clear path from pilot to scale. The proposed React/Supabase stack is conditional on deployment-region and regulatory validation; no infrastructure is currently represented as provisioned.

## Document map

- 01 Context and architecture decisions
- 02 Logical applications and trust boundaries
- 03 Domain boundaries and dependency rules
- 04 Key interaction sequences
- 05 Infrastructure and residency decision
- 06 Availability, performance and observability
- 07 Architecture governance

# 01 Context and architecture decisions

| Decision | Proposed baseline | Rationale / exit condition |
|---|---|---|
| Runtime | React + TypeScript + Vite PWA; shared components | Small team can share code; review SSR for SEO/public discovery |
| Backend | PostgreSQL + authenticated service/RPC layer; Supabase candidate | Transactional consistency and RLS; hosting approval gate |
| Topology | Modular monolith with isolated workers | Avoid premature microservices; split only measured bottlenecks |
| Realtime | Authorized branch/session event notifications | Events invalidate/refetch authoritative data; no blind trust |
| Job processing | Transactional outbox + worker leases | Durable asynchronous work, bounded retries and replay |
| Integrations | Provider adapters | Replace payment, AI, messaging without core rewrite |
| Domain | dinehere.rw canonical, www redirect | Subdomains staged after certificate and ownership verification |

# 02 Logical applications and trust boundaries
| Application | Route/host proposal | Access | Responsibility |
|---|---|---|---|
| Public customer PWA | dinehere.rw/r/:slug, /t/:token | Public + scoped guest | Menu, context, cart, order, loyalty |
| Business | app.dinehere.rw | Tenant membership | Restaurant, branches, menu, reports and campaigns |
| Staff / kitchen | staff.dinehere.rw / kitchen.dinehere.rw | Branch permissions | Queue, table, preparation, cashier |
| Admin | admin.dinehere.rw | Separate privileged grants | Tenants, support, subscriptions, incidents |
| API | api.dinehere.rw/v1 | Auth/guest/public as defined | Validate, authorize, transact, respond |
| Documentation/help/status | docs/help/status.dinehere.rw | Appropriate public/restricted | Documentation, help and independent status |

Preserve user-selected apex and www URL; actual DNS not verified. Earlier /:restaurant slug examples may be supported as redirects after reserving system names (admin, api, t, o, r, help). Do not use tenant subdomains without host validation. Separate production/staging origins and cookies; don't share privileged cookies across subdomains unnecessarily. Use HTTPS and explicit allowed origins. Public pages may cache published menu data by tenant, branch, locale and version; never cache private orders in shared CDN.

# 03 Domain boundaries and dependency rules
| Domain | Owns | Depends on |
|---|---|---|
| Identity/tenancy | Membership, branch, permission grants | Auth provider |
| Context | Entry tokens, validated context, session membership | Identity, catalog, tables |
| Catalog | Categories, products, variants, prices, publication | Tenancy |
| Orders | Quote, line snapshots, fulfillment, state history | Context, catalog, availability |
| Kitchen | Queue projections, preparation transitions | Orders |
| Billing | Bill allocations, payment intents, provider reconciliation | Orders, licensed adapters |
| Delivery | Coverage, fee quote, dispatch state | Order, contact/location |
| CRM & loyalty | Consent, customer links, visits, point ledger | Completed orders |
| Automation | Workflow versions, jobs, run history, suppression | Events, consent |
| AI | Menu retrieval, constrained recommendations, usage quota | Catalog, context, quote tools |
| Analytics | Derived reports and metric definitions | Authoritative events/records |

Avoid cyclic dependencies: completed orders emit durable events; rewards and campaign processing consume them idempotently rather than updating order tables directly. Staff order events and analytics are projections, not independent source-of-truth orders. Domain services validate inputs and use transactional repositories; UI cannot directly update privileged fields. Provider adapters exchange minimized data; isolate secrets.

# 04 Key interaction sequences
**Workflow:** Table QR → Resolve public context → Authorize participant → Quote / validate → Commit order → Outbox event
On public entry, resolve opaque QR token to active restaurant/branch/table and mode hint. QR lookup does not return session records. Join requires staff authorization or short-lived challenge. The API calculates canonical price and validates branch/mode/stock/session. Commit order, lines, initial event and outbox row in one transaction, unique idempotency key and request hash. Return authoritative order ID. Kitchen receives an event, refetches allowed queue and transitions with expected version. Network retry cannot create duplicate orders.

**Workflow:** Payment request → Provider hosted checkout → Signed callback → Reconcile → Mark verified payment
Payment service creates provider intent with amount/currency and merchant reference. Customer redirects to provider; redirect return alone is not success. Webhook adapter verifies signature and event uniqueness, validates amount/merchant/currency and updates ledger in transaction. Pending/unknown stays pending until reconciliation. Outbox triggers receipt/notification; statutory fiscal invoice remains separate.

# 05 Infrastructure and residency decision
Proposed environments: local synthetic data, isolated CI, staging with synthetic or approved anonymized records, production. DNS, TLS, deployment, secrets and migration credentials isolated. Infrastructure-as-code/configuration versioned; vendor account access controlled with MFA and separate service identities.

Critical constraint: Rwanda's data protection law restricts storage outside Rwanda without authorization. Validate region for database, storage, logs, backups, AI prompts, messaging, CDN and support access before provisioning personal-data workloads. If authorization cannot be obtained, select lawful local infrastructure or redesign data flow. Managed Supabase/Vercel/OpenAI are candidates, not an approved data-hosting decision. See DH-14.

# 06 Availability, performance and observability
| Proposed pilot objective | Measurement / response |
|---|---|
| Public menu p95 ≤2 s | Defined phone/network test; optimize images, cache published data only |
| Order submission p95 ≤2 s excluding provider | Server timing, lock waits, duplicate/error rate; degrade safely |
| Staff queue freshness ≤5 s under good network | Event lag, reconnect and authoritative refresh |
| Recovery point ≤24 h, recovery time ≤4 h | Restore exercise; refine for transactional loss risk before live payments |
| Availability 99.5% monthly pilot target | External health check and service incident log; not contractual SLA |
| Job backlog | Oldest pending job, retry counts, dead-letter rate; alert against agreed thresholds |

Use structured logs with correlation IDs, tenant scope (not raw personal data), route, duration and result. Track p95/p99, DB pool saturation, slow query, order errors, event lag, payment mismatch and consent suppression. Workers lease jobs via atomic claims; retry with bounded exponential backoff + jitter, then dead-letter; operator replay must not duplicate side effects. Cache never substitutes for authorization.

# 07 Architecture governance
ADR register: ADR-001 modular monolith; ADR-002 stack/region conditional; ADR-003 context resolution priority; ADR-004 guest authorization; ADR-005 payment merchant settlement; ADR-006 outbox worker; ADR-007 domain routes; ADR-008 data retention. Each records context, alternatives, decision, consequences, status and owner. Validate migration strategy, deployment region, provider contracts, permissions and load assumptions before release. DH-07 physical model and DH-10 API are proposed compatible contracts; changes require joint review.

References: Supabase Realtime Authorization https://supabase.com/docs/guides/realtime/authorization ; Rwanda DPO cloud storage guidance https://dpo.gov.rw/news-and-updates/news/article/cloud-storage-under-rwandas-data-protection-law-what-you-need-to-know .

---
DineHere | Better dining starts here. | Controlled draft
