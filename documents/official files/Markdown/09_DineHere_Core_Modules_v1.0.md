# DineHere — Core Module Engineering Specification

**DH-09 | v1.0 | 4 December 2026 | Draft specification; proposed**

**Better dining starts here.** · dinehere.rw

Responsible function: Domain engineering (proposed).

## Introduction

Defines the operational contracts for DineHere modules, prioritized from identity and ordering to engagement, automation and commercial operations. Each module has a scope, contract, state invariants and acceptance evidence; implementation tasks must link to the retained PRD identifiers.

## Document map

- 01 Identity, smart context and session engines
- 02 Digital menu and order engine
- 03 Payments, delivery and customer records
- 04 Engagement, loyalty and automation
- 05 Example service contract and failure handling
- 06 Integration and delivery boundaries

# 01 Identity, smart context and session engines
**Workflow:** Entry token → Validate active resources → Resolve mode → Authorize session → Request missing fields
| Module / trace | Contract and invariants | Acceptance evidence |
|---|---|---|
| MOD-01 SCRE (FR-022/023/028/031) | Resolve verified token and resource ownership; explicit mode valid only if enabled; current entry overrides stale hints; visible resolved context; return missing fields/allowed actions | Table link gives dine-in; general link asks mode once; wrong branch conflict clears incompatible state |
| MOD-02 Identification (FR-020/021) | UUID + scoped reference; product variant separate identity; immutable historical links; no secret in readable code | Duplicate code rejected; rename retains order link; two variants distinct |
| MOD-03 Tables/sessions (OPS-04, FR-024–027) | Permanent table vs temporary session; staff open/authorize; high-entropy revocable QR; independent member carts; one live session; close revokes | Parallel open one winner; copied QR cannot see bill; two members order independently |

SCRE response includes restaurant_id, branch_id, mode, table_id if appropriate, session_id only if authorized, allowed_modes, missing_fields, conflict_reason, allowed_actions, context_version and expires_at. Deterministic priority: explicit valid customer change > current valid entry > live authorized session > saved preference hint > unknown. Explicit switch still needs context conflict reconciliation. GPS optional only for delivery suggestion, not proof of presence. Disabled branch/mode fails closed. Never ask name, address or phone merely to view menu.

Session state: open → active → closing → closed. New orders require active authorized membership; closing blocks new orders unless explicit reopen authorized. At most one active/open/closing session per table. Closing reconciles outstanding bill or records approved exception; old members and join challenge expire. If diners move, authorize staff migration with lock on both tables and audit; do not silently rewrite order history.

# 02 Digital menu and order engine
| Module / trace | Contract and invariants | Acceptance evidence |
|---|---|---|
| MOD-04 Catalog (OPS-03, FR-021/032) | CRUD category, product, variant, modifier; publish validated version; branch/mode offers; price and ingredient provenance; archive rather than delete used items | Unpublished/sold-out variant blocked by API; historical order stable after rename |
| MOD-05 Orders (OPS-05/07) | Quote current canonical price; confirm valid mode/branch/session; validate modifiers/quantities; commit order, snapshot/event/outbox atomically; idempotency | Retry returns one order; stale price conflict; reject unauthorized transition |
| MOD-06 Kitchen (OPS-06) | Branch/station queue; accept/prepare/ready/serve handoff; event + versioned refresh; no unrelated CRM | Reconnect retrieves current queue; concurrent changes reject stale version |

**Workflow:** Draft → Submitted → Accepted → Preparing → Ready → Fulfilled → Completed
State transitions: submitted→accepted/rejected/cancelled; accepted→preparing/cancelled under policy; preparing→ready or approved cancellation; ready→served (dine-in), collected (takeaway) or dispatched→delivered (delivery); fulfilled→completed. Rejection and cancellation require actor and reason. Never force every branch to use a courier. Payment state independent: unpaid, pending, partially_paid, paid, refund_pending, refunded or failed. Post-submission order adjustments use explicit versioned change/void with approval, not arbitrary line overwrite.

# 03 Payments, delivery and customer records
| Module / trace | Contract and invariants | Acceptance evidence |
|---|---|---|
| MOD-07 Billing (OPS-08, FR-030) | Bill by order/session; shared view authorized; allocate by item/amount; atomic balance lock; provider verification; cash audit; explicit refund ledger | Two simultaneous payments never exceed due; duplicate event credits once |
| MOD-08 Delivery (FR-023/028/029/032) | Enabled branch, delivery zone and fee quote; confirm destination/contact; courier assignment scoped; status and proof minimized | Denied GPS manual fallback; out-of-zone rejected; wrong courier denied |
| MOD-09 CRM (ENG-01, FR-027/029) | Tenant-linked identity, guest remains optional, verify contact before linking; consent evidence; address ownership and deletion | Guest order without opt-in; customer cannot see another tenant profile |

Takeaway requires pickup branch and pickup reference; name/phone only if needed. Delivery must provide confirmed address/contact and serviceability before final submission. Quoted fee and ETA source visible; if no supported ETA, show unknown. Restaurant-managed delivery is pilot option, not a marketplace or live courier network. No sensitive contact data in kitchen queue. Cash or external payment recording available where permitted; provider integrations gated.

# 04 Engagement, loyalty and automation
| Module / trace | Contract and invariants | Acceptance evidence |
|---|---|---|
| MOD-10 Loyalty / offers / referral (ENG-02/05/08) | Versioned eligibility, expiry, caps, append-only ledger, unique qualifying event; no self-referral or review rewards | Concurrent redemption cannot exceed cap/balance; refund reverses points once |
| MOD-11 Automation (ENG-06/07/09) | Trigger/condition/delay/action graph, versioned publish, preview/approval, execution ledger, lease/retries; check consent immediately before send | Paused/withdrawn contact suppressed; retry dedup; timezone schedule test |
| MOD-12 AI (ENG-03) | Retrieval from approved catalog by tenant and mode; structured item IDs; tools restricted to search/quote/cart suggestions; confirm before mutation | Unsupported product/allergen escalates; injection cannot call privileged tool |
| MOD-13 Inventory (OPS-10) | Ingredient or SKU ledger, recipe quantities, movement reason, availability rules and low-stock alert | No negative stock unless authorized policy; correction recorded as movement |
| MOD-14 Analytics (OPS-09) | Defined metric grain, real events and transactions, scope, timezone, completeness; no fabricated metrics | Reconcile daily totals with ledger; show unknown when data unavailable |
| MOD-15 Notifications (ENG-06/07) | Transactional vs marketing purpose, templated locale, consent where required, provider IDs/status, suppress/retry | Opt-out honored, provider bounce suppressed, duplicate event no duplicate send |
| MOD-16 Admin (OPS-01/02) | Tenant provisioning, entitlements, support case scopes, audit and security controls | Platform admin not automatically entitled to private CRM; audited suspension |

Automation example: order.completed → loyalty entry if eligible → transactional thank-you when allowed → delay seven days → check new qualifying visit → if none and current consent/limits allow, issue one return offer. Each run uses a stable version+event+step dedupe key. Do not reward Google reviews. Feedback asks all eligible guests consistently and supports independent private feedback (ENG-04).

# 05 Example service contract and failure handling
```text
submitOrder(context, quoteId, items, idempotencyKey):
  authenticate guest/staff; authorize tenant and branch
  begin transaction
    claim idempotency key + compare request digest
    validate active context, session and fulfillment fields
    recalculate price, modifiers, availability and fees
    if changed: return conflict (no order committed)
    create order + immutable line snapshots
    append status event + outbox event
    persist idempotent response reference
  commit; return authoritative order reference
```
Provider failure must not block core browsing. If messaging or AI fails, keep deterministic menu and order available. A disconnected staff app shows stale status and refreshes; not accepted until commit. If payment uncertain, suppress repeat charge, reconcile before status changes. If fiscal invoice unavailable, follow restaurant's approved fallback and reconcile; no fabricated invoice ID. All exception actions audited with correlation ID.

# 06 Integration and delivery boundaries
Phase 1 requires tenancy/auth/permissions. Phase 2 requires MOD-01–06 plus enabled fulfillment and minimal delivery handling; defer integrated settlement, split bills and AI until verified. Phase 3 adds payment, CRM, consent, loyalty, AI and feedback. Phase 4 adds automation, referral and inventory; Phase 5 commercial readiness. Each feature must have data schema, role checks, API contract, UI states, unit/integration/e2e tests and rollback plan. Cross-module events are versioned and backward compatible. Track actual implementation by PRD ID; no module is marked complete simply because a specification exists.

---
DineHere | Better dining starts here. | Controlled draft
