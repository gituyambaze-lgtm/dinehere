# DineHere — Restaurant Onboarding & Operations Handbook

**DH-15 | v1.0 | 4 December 2026 | Draft specification; proposed**

**Better dining starts here.** · dinehere.rw

Responsible function: Operations & support (proposed).

## Introduction

Provides operational procedures for restaurant onboarding, pilot service, staff handoff, customer support, outage response and exit. All service levels are proposed internal targets until staffing and contracts are approved.

## Document map

- 01 Onboarding lifecycle and ownership
- 02 Restaurant launch checklist
- 03 Day-to-day restaurant SOP
- 04 Support and incident operations
- 05 Continuity and reconciliation runbook
- 06 Pilot metrics, training and offboarding

# 01 Onboarding lifecycle and ownership
**Workflow:** Qualify → Sign / verify → Configure → Train → Dry run → Pilot → Review
| Step | Owner / evidence |
|---|---|
| Qualify venue | Commercial lead: segment, branches, device/network, existing POS and service workflow |
| Agreement | Owner + legal: contract, data roles, pricing, refund responsibilities, consent notices |
| Provision | Platform operator: tenant, verified owner, first branch, grants, locale and currency |
| Catalog | Restaurant manager: categories, variants, prices, modifiers, ingredients, allergens, images, modes |
| Physical setup | Staff lead: table code, QR print, counter QR, branch signage, test scan |
| Operations | Configure kitchen stations, service hours, enabled modes, delivery coverage, cashier process |
| Training | Waiter/kitchen/cashier/manager exercises using synthetic orders; record attendance and competence |
| Dry run | QA: full customer-to-kitchen-to-payment simulation, offline and failed order handling |
| Pilot | Named venue champion, limited shifts, support contacts, issue log and rollback plan |

Do not enable a feature that has not passed security and compliance gates. Do not import contact lists without verified purpose and authorization. Verify venue-specific menu data before publication, including explicit unknown allergen fields. Domain and QR links should be scanned on real phones; verify readable table number, print contrast and sufficient QR quiet zone. Replacement QR revokes old token; no manual reuse.

# 02 Restaurant launch checklist
| Area | Must confirm |
|---|---|
| Identity | Correct restaurant/branch name, slug, opening hours, contact and active owner |
| Menu | Published item/variant code, price/currency, available modes, modifiers, approved pictures, allergens verified or unknown |
| Tables | Physical table labels match unique QR mapping; old codes retired; staff session authorization tested |
| Fulfillment | Dine-in/table session, takeaway pickup reference, delivery destination and serviceability for enabled modes |
| Staff | Unique accounts, branch grants, MFA where required, no shared passwords, shift handoff |
| Payments | Cash or licensed provider flow verified; fiscal receipt process confirmed; refunds approval path |
| Connectivity | Network/device checks, power backup/manual workflow, recovery and reconciliation |
| Privacy | Notices, marketing choices, lawful data processing and provider approvals |
| Support | Named venue champion, contact channel, escalation, incident template, fallback plan |

A live service simulation should include a QR scan at the actual table, guest checkout, staff authorization, preparation, serving, settlement and closing session. Test wrong table, sold-out item, duplicate click, customer changes mode, kitchen network loss, and payment pending. Signoff by restaurant manager and DineHere implementation owner.

# 03 Day-to-day restaurant SOP
| Role / stage | Procedure |
|---|---|
| Manager opening | Verify branch hours, menu availability/prices, staff roles, devices and network; review unresolved prior orders |
| Waiter | Open/authorize current table session; confirm guest context; handle service requests; do not join prior party |
| Kitchen | Accept according to policy, read item/modifier/note, mark preparing/ready; escalate unavailable items; no customer CRM |
| Cashier | Check authorized bill, confirm amount and payment state; record cash or verify provider; issue applicable fiscal receipt |
| Delivery | Confirm assignment, destination/contact, handoff, dispatch and delivery; report failure; do not retain unnecessary customer data |
| Manager closing | Resolve open orders, settle/approve exceptions, close sessions, reconcile payment ledger and fiscal receipts, review incidents |

If product unavailable after acceptance, staff records reason and offers a customer-approved alternative or cancellation/refund under agreed policy. Never silently replace items or prices. Group billing requires authorization; guest sees own items unless shared access approved. Table session closed only after reconciliation or documented exception. Staff should not manually change payment status to fix a provider error.

# 04 Support and incident operations
| Severity | Example | Proposed response / action |
|---|---|---|
| SEV1 critical | Suspected tenant leak, duplicate charges, platform-wide order outage | Immediate internal escalation; pause affected feature, preserve evidence, notify responsible parties |
| SEV2 high | Branch cannot accept orders, kitchen queue stale | Acknowledge within 1 hour during agreed coverage; switch manual fallback, investigate |
| SEV3 normal | Menu edit issue, minor UI defect | Next staffed business window; track issue and workaround |
| SEV4 request | Training, feature request, cosmetic feedback | Record, prioritize during weekly review |

**Workflow:** Report → Categorize → Assign → Resolve / workaround → Verify → Close
Support record includes case ID, tenant/branch, authorized reporter, order reference, timestamp, device/network, symptom, severity, reproduction steps, redacted evidence, owner, actions and final outcome. Never request PIN, password or full payment card details. Case-scoped access approved and expiring; never expose other tenants. Publish accurate incident status; no unverified “resolved”. Escalate personal data breach immediately and follow DH-14 legal process.

# 05 Continuity and reconciliation runbook
If network fails, preserve safe cart locally but do not claim order sent. Staff uses approved manual order numbering and cash/fiscal process if needed. Mark system unavailable, avoid parallel duplicate order capture, and tell customers clearly. On reconnect, refetch authoritative queue, check idempotency/order IDs, reconcile manual orders and payments with manager approval; record adjustments and incident. Do not replay new charges blindly. If provider unavailable, disable affected payment option, preserve pending intents and reconcile using provider reference. If kitchen display fails, use approved alternate queue or manual handoff, then verify completion state.

Backup recovery: incident commander authorizes restore into isolated environment; verify data integrity, tenant policies, order/payment balances, secrets, logs and recovery point. Reopen by branch/feature in phases after review. Document loss window, reconciliation and customer communication. No automatic restoration of expired consent, revoked permissions or guest credentials without validation.

# 06 Pilot metrics, training and offboarding
| Metric / procedure | Owner / outcome |
|---|---|
| Weekly pilot review | Venue manager and product lead: activation, conversion, queue time, corrections, support hours, guest feedback, open defects |
| Training | Role-specific quick guides, QR and session drills, payment pending/refund, privacy and outage fallback |
| Escalations | Owner approves pricing/operational policy; technical lead fixes defects; legal/privacy lead handles rights and incidents |
| Offboarding | Disable new orders at agreed time, settle balances, revoke grants/tokens, export authorized records, archive/deletion per contract/law |
| Post-pilot | Obtain signed UAT and business evidence; convert only after explicit paid agreement; record changes to scope |

Suggested pilot cadence: onboarding day, monitored first shift, end-of-day reconciliation, weekly review with named champion. This is not a guarantee of staff availability. Provide accessible materials in English, Kinyarwanda and French as appropriate, professionally validated. Operational and support capacity must be agreed before commercial launch. Related DH-04 commercial plan, DH-05 permissions, DH-08 security, DH-12 testing, DH-14 legal framework.

---
DineHere | Better dining starts here. | Controlled draft
