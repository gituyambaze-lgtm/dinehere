# DineHere — API & Integration Specification

**DH-10 | v1.0 | 4 December 2026 | Draft specification; proposed**

**Better dining starts here.** · dinehere.rw

Responsible function: Backend & integrations (proposed).

## Introduction

Defines proposed versioned API contracts, authorization, error semantics, idempotency and third-party adapters. Routes and payloads are specifications; an OpenAPI schema, sandbox contract tests and actual integrations must be implemented and approved before deployment.

## Document map

- 01 API conventions and request lifecycle
- 02 Public and context API
- 03 Order, kitchen and business API
- 04 Payment, engagement and administrative API
- 05 Provider integration and events
- 06 Errors, contract tests and provider readiness

# 01 API conventions and request lifecycle
Base proposal: https://api.dinehere.rw/v1. HTTPS only; JSON UTF-8, UTC ISO 8601 timestamps, UUIDs as strings, integer minor-unit money + currency, locale-aware display client-side. Use scoped bearer token for staff or secure guest credential (cookie or scoped bearer, final choice ADR-004). Do not use client-supplied role/tenant as authorization. Resolve tenant from verified resource and grant. Validate request sizes, types, enum values, pagination limits and expected version. Return request_id/correlation ID; log redacted metadata.

| Status | Contract |
|---|---|
| 200 / 201 | Query success / newly committed resource |
| 202 | Accepted asynchronous task; not business completion |
| 400 / 422 | Malformed or valid JSON with business validation failures |
| 401 / 403 | Authentication required / forbidden (use 404 where existence must be hidden) |
| 404 | Resource unavailable or inaccessible without leaking tenancy |
| 409 | Price/context/version conflict or idempotency payload mismatch |
| 429 | Rate limit; Retry-After where applicable |
| 503 | Temporarily unavailable; retry only safe/idempotent operations |

**Workflow:** Request → Auth & scope → Validate → Transaction → Response / event
List endpoints use cursor pagination, stable sort by created_at+id, max page size proposed 100. Filter and sort allowlists. Mutating requests accept Idempotency-Key where retryable; same key + payload returns original response; same key + different payload returns 409. Optimistic writes use expected_version or If-Match. Version backward-incompatible routes; deprecate with notice and migration path.

# 02 Public and context API
| Method / path | Auth | Behavior |
|---|---|---|
| GET /restaurants/{slug} | Public | Published profile and active branch summaries |
| GET /branches/{id}/menu?mode= | Public | Published menu, availability, version, ETag |
| GET /products/{id} | Public | Published product/variants and approved allergen status |
| POST /context/resolve | Public/guest | Verify token/hint, return allowed modes and missing fields; no private session |
| POST /guest-sessions | Public, rate-limited | Create scoped guest credential |
| POST /dining-sessions/join | Guest + challenge | Validate current session, staff authorization, return scoped credential |
| POST /quotes | Guest/staff | Canonical totals, availability, fee, expiry, context version |
| POST /orders | Guest/staff | Atomic submit, scoped authorization, idempotency |
| GET /orders/{id} | Own/authorized staff | Order state and permitted fields |
| POST /orders/{id}/service-requests | Own participant | Call waiter or allowed service action; throttle |

```json
{
  "entry_token": "opaque-example",
  "explicit_mode": "dine_in",
  "context_version": 1
}
```
Illustrative response: restaurant and branch UUIDs, mode=dine_in, table_label=T-012, table_id, session_authorized=false, missing_fields=[session_authorization], allowed_modes, expires_at, version. Do not expose an existing party's session identifier to an unauthenticated QR scanner; join challenge design must authorize lookup safely.

# 03 Order, kitchen and business API
| Method / path | Permission / behavior |
|---|---|
| POST /tenants | Controlled onboarding; create tenant, owner and first branch atomically |
| POST /tenants/{id}/invitations | staff.invite; cannot delegate above grantor authority |
| PATCH /memberships/{id} | staff.revoke / role management; version guard |
| POST /branches/{id}/tables | table.manage; unique code |
| POST /tables/{id}/qr-entries/rotate | QR.rotate; revoke old token and return printable link once |
| POST /tables/{id}/sessions | session.open; one live session |
| POST /dining-sessions/{id}/close | session.close; settle/exception, revoke joins |
| POST /products / PATCH /products/{id} | menu.manage; validate scope and version |
| POST /products/{id}/publish | menu.manage; validate catalog, availability and rights |
| PUT /variants/{id}/branch-offers/{branchId} | menu.manage scoped; price/availability by mode |
| GET /branches/{id}/orders | order.read_branch; cursor/status filters |
| POST /orders/{id}/transitions | Authorized transition; expected version, reason when needed |
| GET /branches/{id}/kitchen-queue | kitchen.read; minimized projection, station filter |
| POST /deliveries/{id}/transitions | Assigned courier/manager; allowed state and proof |

Order request example (all IDs illustrative):
```json
{
  "quote_id": "00000000-0000-4000-8000-000000000001",
  "context_version": 3,
  "items": [{"variant_id": "00000000-0000-4000-8000-000000000002",
             "quantity": 2, "modifier_ids": []}],
  "fulfillment": {"mode": "dine_in"}
}
```
Dine-in session membership resolved from credential; server does not trust table_id supplied by client. Delivery payload adds confirmed destination reference/contact and quote; takeaway adds pickup branch/time when required. Server verifies quote hash against submitted items and recalculates. Return 201 with id/code, submitted state, payment state, total/currency, version and authorized tracking URL. Never return card or provider secrets.

# 04 Payment, engagement and administrative API
| Method / path | Contract |
|---|---|
| POST /bills/{id}/allocations | Authorized payer/cashier; lock bill, validate remaining balance |
| POST /payment-intents | Authorized bill payer; provider merchant and amount server-calculated |
| GET /payment-intents/{id} | Own/authorized staff; authoritative verified status |
| POST /webhooks/payments/{provider} | Signature + replay guard; raw body verification; no browser auth |
| POST /payments/{id}/refunds | payment.refund; configured approval, ledger and provider reconciliation |
| POST /customers/me/consents | Verified customer; purpose/channel evidence and withdrawal |
| CRUD /customers/me/destinations | Own; optional save; fresh confirmation at checkout |
| POST /offers/{id}/claims / redemptions | Eligibility, expiry, cap and atomic dedup |
| GET /customers/me/loyalty | Own tenant ledger and balance |
| POST /feedback | Eligible guest/order; no reward for review |
| POST /campaigns / {id}/publish | Campaign grant; preview, approval, version |
| POST /workflows/{id}/publish | Automation grant; graph validation, version |
| POST /ai/menu-chat | Rate-limited guest/customer; catalog grounding, no direct submit |
| GET /branches/{id}/analytics | Scope and metric definitions; period/timezone |
| POST /admin/support-access | Case-scoped approval, expiry and audit |

# 05 Provider integration and events
**Workflow:** Domain event → Outbox commit → Worker lease → Provider adapter → Result / retry
| Provider adapter | Proposed integration boundary / launch gate |
|---|---|
| Payments / MoMo | Licensed merchant provider, hosted checkout, settlement direct to merchant where supported; sandbox and reconciliation before launch |
| Fiscal invoicing | RRA-approved EIS/EBM process; receipt/invoice distinction; restaurant-specific obligations and certified integration validation |
| Email / SMS / WhatsApp | Provider account and approved templates, sender identity, purpose/consent, bounce/opt-out handling, rate/cost limits |
| AI | Approved model/provider, no secrets/PII by default; retrieval via typed tools; cost limits and residency review |
| Maps / delivery | Optional location, manual fallback, service zone and fee; provider terms and residency review |
| Storage / hosting | Private draft media, public published assets; signed downloads; approved regions including backups/logs |

Event envelope: event_id UUID, type (order.submitted.v1, order.completed.v1, payment.verified.v1, consent.withdrawn.v1), tenant_id, branch_id if relevant, aggregate_id, aggregate_version, occurred_at, correlation_id, payload_ref. Outbox writes same transaction as domain mutation. Consumers deduplicate by stable event/step key; accept out-of-order only when version/state valid; poison events dead-letter and operator replay idempotent. Realtime channels private, scoped; event only signals refresh of authorized data.

# 06 Errors, contract tests and provider readiness
```json
{
  "error": {
    "code": "CONTEXT_CONFLICT",
    "message": "Your order context changed. Review your cart.",
    "details": {"requires_requote": true},
    "request_id": "example-correlation-id"
  }
}
```
Error codes: INVALID_QR, SESSION_NOT_AUTHORIZED, SESSION_CLOSED, MODE_DISABLED, ITEM_UNAVAILABLE, PRICE_CHANGED, ADDRESS_OUT_OF_ZONE, VERSION_CONFLICT, IDEMPOTENCY_CONFLICT, PAYMENT_PENDING, CONSENT_REQUIRED, RATE_LIMITED. Errors never expose SQL, stack trace, other tenant existence, secrets or raw provider payload. Public client handles 409 by showing changed facts and requiring confirmation; does not blindly retry a new order.

Acceptance: schema validation, missing/invalid auth, A/B tenant IDs, replay key, quote mismatch, concurrent session/order/payment, malformed signed webhook, amount mismatch, late callback, provider timeout, opt-out, cursor stability and event replay. Record provider sandbox evidence, legal approval, credentials rotation, outage behavior, cost caps, settlement and cancellation support. API contract is not a live endpoint or confirmed vendor agreement.

---
DineHere | Better dining starts here. | Controlled draft
