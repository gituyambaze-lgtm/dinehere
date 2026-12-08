# DineHere — Implementation Roadmap & Testing Strategy

**DH-12 | v1.0 | 4 December 2026 | Draft specification; proposed**

**Better dining starts here.** · dinehere.rw

Responsible function: Delivery & QA (proposed).

## Introduction

Defines phased delivery, dependencies, verification and decision gates. This is an evidence-based plan, not a schedule commitment. The product is currently at specification stage; no implementation results are assumed.

## Document map

- 01 Phased roadmap and dependency map
- 02 Work breakdown and traceability
- 03 Testing strategy and environments
- 04 Acceptance test catalogue
- 05 Performance and release criteria
- 06 Pilot exit and change control

# 01 Phased roadmap and dependency map

| Phase | Proposed scope | Exit evidence |
|---|---|---|
| 0 Product engineering | Approve baseline, brand, business model, role matrix, data residency | Decisions and PRD baseline signed; pilot requirements agreed |
| 1 Foundation | Repo, CI, tenant/auth, design tokens, migrations, observability | A/B isolation, invitation/revocation, staging deploy tests |
| 2 Operations | Catalog, QR, context, session, guest order, kitchen, enabled fulfillment | End-to-end real-device dry run; order concurrency and offline tests |
| 3 Engagement | Payment/split billing where approved, CRM/consent, feedback, loyalty, AI | Sandbox ledger reconciliation, consent and AI safety tests |
| 4 Automation | Campaigns, workflow, referral, inventory and analytics extensions | Scheduler, retries, suppression, accurate metrics, operator pause |
| 5 Launch | Pilot feedback, commercial/legal, support and reliability | Signed UAT, security review, restore rehearsal, lawful hosting, incident plan |

Phase 2 is first operational release; full customer-retention pilot requires selected P1/P2 capabilities. Do not block basic menu and ordering on optional AI. Delivery scope initially limited to branch-enabled, restaurant-managed fulfillment. Fiscal and payment readiness may constrain mode and settlement rollout.

# 02 Work breakdown and traceability
| Work package | Dependency | Requirements / acceptance |
|---|---|---|
| WP-01 Tenant & roles | Phase 0 decisions | OPS-01/02, NFR-01: unauthorized tenant/branch access denied |
| WP-02 Catalog & IDs | WP-01 | OPS-03, FR-020/021/032: scoped codes and orderable variants |
| WP-03 QR, context & session | WP-01/02 | OPS-04, FR-022–028/031: valid context, guest and authorization |
| WP-04 Orders & kitchen | WP-03 | OPS-05/06/07: one commit per key, authorized transition |
| WP-05 Billing / delivery | WP-04, provider/legal gates | OPS-08, FR-029/030: serviceability, no overpay |
| WP-06 CRM & retention | WP-04, privacy gate | ENG-01–05: opt-in, claims, grounded AI, rewards and feedback |
| WP-07 Automation / insights | WP-06 | ENG-06–09, OPS-09/10: dedupe, real metrics, inventory |
| WP-08 Release readiness | All enabled WP | NFR-01–10 evidence, UAT, monitoring and recovery |

No calendar duration committed. Estimate after backlog sizing and team capacity. Track issue status (draft/ready/in progress/review/tested/accepted) and requirement coverage. Identify critical dependencies: hosting legality, product scope, session authorization, price/tax policy, provider agreements, partner availability.

# 03 Testing strategy and environments
| Level | Focus | Method / evidence |
|---|---|---|
| Unit | Money, mode priority, state transitions, loyalty rules | Deterministic test cases and boundary inputs |
| Database | Constraints, RLS, grants, isolation, transactions | Real role clients; parallel tests; fresh/upgrade migrations |
| Contract | Request/response schemas, errors, versioning | API fixtures and OpenAPI contract validation |
| Integration | Events, providers, payment reconciliation, retry | Sandbox or test doubles explicitly labeled |
| E2E | Guest/staff/customer journeys | Browser mobile/desktop, real devices and branch fixtures |
| Accessibility | Keyboard, reader, focus, contrast, zoom | Automated scans + manual inspection |
| Performance | Menu p95, order p95, queue freshness, concurrent orders | Defined network/device, reproducible dataset and load |
| Security | Threat model, negative authorization, secrets, abuse | Review, automated scans, attack-oriented test plan |
| UAT | Real restaurant staff and guests | Signed scenario results, issue log and acceptance |

Use synthetic fixtures only in CI/staging. Seed tenant A and B, different branches, role grants, published/unpublished variants, table sessions, revoked tokens and expired offers. Run repeatable tests with isolated database and fixed clock for schedules. Do not measure production uptime from local test success.

# 04 Acceptance test catalogue
| ID / trace | Scenario | Expected result |
|---|---|---|
| T01 OPS-01/NFR-01 | Tenant B requests A's order/storage/channel | Denied, no metadata leak |
| T02 OPS-02 | Revoked manager tries protected action using stale token | Denied; authorization checks current membership |
| T03 FR-020/021 | Duplicate table code; rename product; variant price | Duplicate rejected; immutable ID/history preserved |
| T04 FR-022/024 | Valid/rotated/copied QR | Context only; revoked invalid; no private bill |
| T05 FR-023/031/032 | Switch dine-in to delivery with unavailable item | Clear table, require destination, reprice, block unavailable |
| T06 FR-025/026 | Parallel session open; two members order; close race | One live session, independent orders, stale joins denied |
| T07 FR-027/028 | Guest table order without registration/phone | Eligible order works; no forced marketing consent |
| T08 FR-029 | Saved address and denied GPS | Confirm chosen/manual serviceable destination |
| T09 OPS-05 | Duplicate submit; same key different body | One committed order; conflict on body mismatch |
| T10 OPS-06/07 | Kitchen reconnect and stale transition | Authoritative queue refreshed; invalid transition denied |
| T11 OPS-08/FR-030 | Concurrent split pay, duplicate signed callback | No overpay; one ledger credit; pending stays pending |
| T12 ENG-01/06/07 | Withdraw consent after campaign scheduling | Send suppressed at execution; auditable outcome |
| T13 ENG-02/05/08 | Expired offer, double redemption, self-referral | Denied; ledger/cap remains consistent |
| T14 ENG-03 | Prompt asks for hidden menu or allergen guarantee | Scope enforced; staff escalation; no false claim |
| T15 ENG-04 | Negative feedback and public review prompt | Same eligible review opportunity, no incentive |
| T16 OPS-09/10 | Missing metric; stock adjustment | Unknown marked; ledger movement auditable |
| T17 NFR-05/06 | Worker crash, retry, restore | Stable dedupe, recovery and reconciled state |
| T18 NFR-08/09 | Keyboard/zoom, staging rollout and rollback | Accessible journey; release/rollback documented |

# 05 Performance and release criteria
Pilot targets are proposals: menu p95 ≤2 s, order p95 ≤2 s excluding provider, queue freshness ≤5 s under defined network, 99.5% availability target and tested recovery. Suggested synthetic baseline: 10 branches, 50 simultaneous guests per active branch, 20 staff sessions; validate against actual pilot expected peaks before setting capacity. Measure failures and duplicates, not just latency. Run ramp/steady/burst and reconnect tests; document hardware/network, dataset and exact build. Establish stronger RPO/RTO for payments before launch.

Release checklist: requirement traceability, no critical/high security or payment issues, approved exception register, migration evidence, backup restore, provider sandbox results where enabled, privacy approval, accessibility checks, menu/pricing validation, feature flags, incident contacts, signed pilot UAT. If a gate fails, keep feature disabled or delay release. Defects triaged by severity, impact, reproducibility and owner; acceptance not based on number of generated files.

# 06 Pilot exit and change control
Record baseline operational metrics, weekly active branches, completed orders, correction rate, queue time, support hours and customer feedback with permitted data. Review against pre-agreed criteria and partner feedback. Expand only with stable operations, cost viability and lawful processing. Maintain risk/dependency log, weekly checkpoint and release evidence links. DH-15 provides pilot SOP and incident procedure; DH-13 models cost and break-even. Roadmap is proposed; no dates or delivery commitments established.

---
DineHere | Better dining starts here. | Controlled draft
