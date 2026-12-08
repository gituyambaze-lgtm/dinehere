# DineHere — Master Product Requirements Document

**DH-01 | v1.2 | 4 December 2026 | Draft for review; approved brand decisions preserved**

**Better dining starts here.** · dinehere.rw

Responsible function: Product (proposed).

## Introduction

Defines the complete product baseline and retains the original v1.1 functional requirement identifiers. DineHere is a multi-tenant restaurant operating and engagement platform, built around context-aware, low-friction ordering. This revision supersedes ARS v1.1 upon approval; it is not evidence of implementation.

## Document map

- 01 Vision, scope and success
- 02 Customer lifecycle and workflows
- 03 Interfaces, roles and access
- 04 Universal identification & product catalog
- 05 Smart Context Resolution Engine (SCRE)
- 06 Dining sessions & multi-customer ordering
- 07 Frictionless ordering & fulfillment
- 08 Functional requirements: operations
- 09 Functional requirements: smart context
- 10 Functional requirements: engagement
- 11 System architecture and integration
- 12 Data model and business rules
- 13 Security, quality and reliability
- 14 Delivery plan, validation and decisions
- 15 Brand, routes and requirement governance

# 01 Vision, scope and success

**Workflow:** Scan → Offer → AI menu → Order → Feedback → Retention

The product connects restaurant operations with customer engagement, rather than treating the menu, orders and marketing as isolated tools.

## Problem and product objectives

- Paper menus and disconnected ordering create friction for guests and staff.
- Restaurants may have little visibility into repeat visits, offer redemptions and campaign outcomes.
- DineHere should connect QR entry, ordering, feedback, consent-based engagement and loyalty in one traceable journey.
- Restaurant teams should be able to manage their own branches, menus, staff and customer relationships independently.

## Scope and priorities

| Priority | Included capabilities |
| --- | --- |
| P0 — Foundation | Tenant onboarding; authentication and roles; menus and unique variants; QR tables; SCRE; guest ordering; dining sessions; dine-in, takeaway and delivery context; staff queue and kitchen display. |
| P1 — Core expansion | Customer CRM; welcome offers; AI menu assistant; payments and split billing; saved destinations; loyalty; feedback and review requests. |
| P2 — Automation | Campaigns; birthday and return reminders; referral rules; workflow builder; basic inventory. |
| P3 — Future intelligence | Demand forecasting; advanced analytics and AI business assistant. |

P0 is the initial operational release. A customer-retention pilot additionally requires selected P1/P2 capabilities. Delivery depends on pilot validation and funding.

## Success metrics (targets to be agreed)

| Metric | Definition |
| --- | --- |
| Scan-to-order conversion | Submitted orders divided by eligible tracked QR sessions. |
| Repeat-customer rate | Identified customers with a repeat completed visit / identified customers in a defined cohort. |
| Order fulfillment | Median time from acceptance to ready; cancellation rate. |
| Campaign effectiveness | Deliveries, opt-outs, eligible redemptions and attributed revenue under a declared attribution rule. |
| Reliability | Order errors, duplicate orders, job failures and availability measured from telemetry. |

No baseline or performance targets are established yet. Pricing, market validation and financial projections are out of scope for this draft.

# 02 Customer lifecycle and workflows

The reference video demonstrates a seven-stage customer relationship loop. The product should reproduce the intent without forcing registration or marketing consent.

| Stage | Customer experience / expected system behavior |
| --- | --- |
| 1. Scan | Open a restaurant or table-specific QR link; resolve restaurant/branch/table or fulfillment context and present the active menu. |
| 2. Offer | Show an optional welcome offer with eligibility and terms; permit dismissal and guest browsing. |
| 3. AI menu | Browse or ask about dishes; return only restaurant-approved data; add available items to a cart and confirm the order. |
| 4. Review | Invite all eligible diners consistently to give feedback or open a public review link; never require a positive rating. |
| 5. Reminders | Schedule eligible birthday or return-visit offers for opted-in customers; suppress on unsubscribe or invalid consent. |
| 6. Rewards | Credit eligible completed orders; show points and available rewards; validate redemption atomically. |
| 7. Referral | Generate a shareable referral link; apply incentives only after a qualifying referred visit. |

## Order lifecycle

Draft → Submitted → Accepted → Preparing → Ready → Served / Collected / Dispatched then Delivered → Completed, depending on fulfillment mode. Rejection and cancellation are separate terminal outcomes. Staff must see a reason when an order is rejected or canceled; payment state is tracked separately.

## Example: repeat-visit automation

On order.completed: create a loyalty ledger entry if eligible; send an allowed thank-you message; schedule a return-visit eligibility check in seven days. If a qualifying repeat visit exists, suppress the return offer. Otherwise, send at most one eligible offer, subject to current consent, frequency limits and validity.

## Exception handling

- Invalid or revoked QR: display a clear recovery message and direct the customer to staff.
- Sold-out item or changed price: revalidate at submission and ask the guest to confirm any updated cart.
- Network loss: preserve the local cart where safe; never show an order as accepted until the server confirms it.

# 03 Interfaces, roles and access

Four coordinated interfaces share a backend, but permissions and navigation are tailored to each user’s work.

| Interface | Capabilities |
| --- | --- |
| Customer PWA | Public menu, context strip, guest ordering, optional account, AI chat, cart, order status, rewards, feedback and consent controls. |
| Restaurant dashboard | Restaurant/branch settings, menus, tables, staff, orders, CRM, campaigns, analytics and export. |
| Staff workspace | Waiter and kitchen queues, service status, cashier actions and order exceptions. |
| Platform administration | Tenant onboarding, platform health, subscription status, support and audited administrative operations. |

## Proposed role matrix

| Role | Allowed scope |
| --- | --- |
| Guest / customer | Public menu; own session and orders; own profile, consent and rewards if identified. |
| Owner | Own tenant settings, branches, staff assignments, reporting, campaign approval and exports. |
| Manager | Assigned tenant/branches; menus, tables, orders, approved campaigns and operational reporting. |
| Waiter | Assigned branch; orders, dining-session authorization and table service; no bulk customer export. |
| Kitchen staff | Assigned branch; preparation details and order status; no customer marketing data. |
| Cashier | Assigned branch; payment recording and reconciliation within permission limits. |
| Delivery staff / partner | Assigned delivery only; minimum destination and contact information; no broader CRM access. |
| Platform admin | Tenant provisioning and platform support; sensitive tenant access only with explicit, audited authorization. |

## UX principles

- Mobile-first customer flow with no app installation; make menu browsing usable on slow connections.
- Provide desktop-oriented dashboard and touch-friendly kitchen workspace with accessible status labels.
- Use clear empty, loading, offline, error and permission-denied states. Never substitute invented production data.

# 04 Universal identification & product catalog

The identity model distinguishes a permanent resource (a table or product) from a temporary event (a dining session or order). Every operational entity has an immutable internal UUID and a readable reference code for staff and customer support.

| Entity | Example reference | Uniqueness scope |
| --- | --- | --- |
| Restaurant | RST-00001 | Platform |
| Branch | BR-001 | Restaurant |
| Table / optional seat | T-012 / T12-S03 | Branch / table |
| Menu product / variant | PRD-00241 / PRD-00241-L | Restaurant / product |
| Order / dining session | ORD-00821 / SES-08321 | Restaurant |
| Customer / staff | CUS-01934 / STF-0032 | Restaurant |
| Delivery / promotion / payment | DLV-00123 / PRM-0021 / PAY-02841 | Restaurant |

## Product identity in practice

| Grilled Chicken Burger (PRD-00241) | Variant reference | Example price |
| --- | --- | --- |
| Regular | PRD-00241-R | 5,000 FRW |
| Large | PRD-00241-L | 6,500 FRW |
| Double | PRD-00241-D | 8,000 FRW |

Each item/variant has a separate identifier, price, ingredients, allergens, preparation time, availability, inventory links, customization options and permitted ordering modes. Branch-specific offers may override availability and price; historical orders retain the original snapshot. Sales history is derived from real order lines, not manually invented. AI resolves product references to verified catalog records and asks about ambiguous variants only when needed.

## Identity integrity

- Enforce uniqueness at the declared scope with database constraints; codes are not passwords or authorization credentials.
- Preserve UUIDs when a product or table is renamed. Do not reuse retired codes within their scope.
- Use opaque, revocable QR tokens linked to the table rather than exposing privileged identifiers. Example: https://dinehere.rw/t/a8Xk29mP (illustrative only).

All reference formats and example prices are illustrative, not production data.

# 05 Smart Context Resolution Engine (SCRE)

Identify automatically, ask only when necessary. SCRE is a deterministic backend service that establishes the restaurant, branch, fulfillment mode, table, guest and session context before an order is accepted.

## Context signals and resolution

| Entry signal | Default interpretation | Required fallback |
| --- | --- | --- |
| Valid table QR | Restaurant + branch + table; dine-in | Staff authorization if no active session |
| Takeaway counter QR / link | Takeaway at specified branch | Confirm pickup branch if ambiguous |
| Delivery campaign link | Delivery at specified restaurant | Confirm service branch and destination |
| Active authorized dining session | Continue dine-in | Revalidate expiry and membership |
| Reorder previous delivery | Suggest last mode and saved address | Customer confirms destination |
| General website / entrance QR | Restaurant context only | Ask for mode if unresolved |

## Resolution rules

- Verify entry token, tenant, branch, table and enabled fulfillment modes on the server. Explicit customer selection overrides a default only if valid; conflicts must not silently move a cart between tenants or branches.
- A valid current entry signal takes precedence over stale local state. If a customer changes mode, clear incompatible table/delivery context, reprice and recheck the cart, then request confirmation if necessary.
- Location permission is optional. GPS can help suggest delivery destination or service coverage, never establish table presence or automatically place an order.
- Keep resolved mode and branch visible and editable. If reliable evidence is missing, ask one targeted question, not a registration form.

## Proposed resolution contract

resolve_context(entry_token, session_credential, explicit_mode) returns validated restaurant_id, branch_id, mode, table_id (if applicable), session_id (if authorized), missing_fields, conflict_reason and allowed_actions. A mode hint or QR link never grants access to private orders.

# 06 Dining sessions & multi-customer ordering

A table is a permanent restaurant asset. Each party occupies a separate time-bounded dining session. Four guests can scan the same table QR and submit individual orders without exposing previous parties' details.

## Session lifecycle

| State | Rule |
| --- | --- |
| Open | Staff opens or authorizes a session for an active table; only one active session per table in the proposed MVP. |
| Active | Authorized guests join with a scoped credential or short-lived join code; each guest has an independent cart and identity. |
| Closing | Staff requests settlement; block or explicitly reconcile further orders; prevent duplicate payments. |
| Closed | Revoke join access; preserve authorized records; next party gets a new session. |

## Example: Table 12 / SES-08321

| Participant | Item | Example amount |
| --- | --- | --- |
| Guest A | Chicken Burger | 5,000 FRW |
| Guest B | Pizza | 8,000 FRW |
| Guest C | Fresh Juice | 2,500 FRW |
| Guest D | Pasta | 6,500 FRW |
| Total | Before any additional charges | 22,000 FRW |

Guests can request service, submit additional orders, and view their own items. Shared bill access requires explicit group authorization; no guest receives another guest's private contact details. P1 split billing supports payment by item or allocated amount and prevents total settlement above the outstanding balance.

## QR and session security

- A static printed QR establishes table context, not physical presence or access to another party's session. Require staff approval or a short-lived table/session challenge before accepting orders where remote scans are a risk.
- Validate membership for every order; expire credentials when the session closes. A stale QR or session cannot expose historical bills.
- Table moves, concurrent joins, close-versus-order races and repeated payment requests require transactional validation and audit records.

# 07 Frictionless ordering & fulfillment

The customer can browse immediately and order as a guest. Information is requested progressively at the moment it becomes operationally necessary. The application must not force registration or marketing consent.

| Information | Dine-in | Takeaway | Delivery |
| --- | --- | --- | --- |
| Restaurant | Automatic | Automatic | Automatic |
| Branch | Automatic via QR | From entry / confirm | Confirm service branch |
| Table | Automatic via QR | Not needed | Not needed |
| Name | Optional | If needed | If needed |
| Phone | Optional | If needed | Required for contact |
| Destination | Not needed | Not needed | Required, confirmed |
| Email / birth date | Optional | Optional | Optional |
| Marketing consent | Optional | Optional | Optional |
| Account | Optional | Optional | Optional |

## Mode-specific order journeys

- Dine-in: scan table QR → view menu → join authorized session → cart → submit → prepare → serve → complete.
- Takeaway: resolve pickup branch → view menu → cart → pickup details if needed → prepare → ready → collect → complete.
- Delivery: resolve restaurant and service branch → view menu → cart → confirm destination and contact → validate coverage, fee and ETA → confirm → prepare → dispatch → deliver → complete.

## Address and checkout experience

Offer a previously saved address (P1) or optional GPS/map pin, manual address or landmark; collect delivery instructions only when needed. Confirm delivery destination and service coverage before payment or order submission. Offer a manual alternative if location permission is declined. No location collection for dine-in when table context is sufficient.

## Customer-facing behavior

A compact context strip displays “Table 12 · Dine-in”, “Pickup · Branch” or “Delivery · Destination” with a change action. Show mode-specific fees and available items; preserve safe cart selections after changes and flag incompatible ones. Do not claim a delivery ETA unless calculated from supported service data.

# 08 Functional requirements: operations

Requirement identifiers are stable references for engineering tasks and acceptance tests. Requirements are retained from v1.1 and remain draft implementation commitments pending approval.

| ID / Priority | Requirement and acceptance condition |
| --- | --- |
| OPS-01 / P0 | Tenant onboarding: create restaurant, owner membership and first branch in a controlled transaction. A user from another tenant cannot read or modify these records. |
| OPS-02 / P0 | Identity and roles: invite, accept, revoke and scope staff roles. Revoked permissions must prevent further protected actions. |
| OPS-03 / P0 | Menu: manage categories, items, variants, modifiers, prices, availability, ingredients and allergen metadata. Only published, available menu items can be ordered. |
| OPS-04 / P0 | Table QR: generate unique revocable public tokens mapped to restaurant, branch and table. Invalid tokens cannot initiate an order for that table. |
| OPS-05 / P0 | Cart and order: support quantity, modifiers, notes and totals. Revalidate price, mode/branch availability and authorized context on the server; repeated submission with one idempotency key yields one order. |
| OPS-06 / P0 | Kitchen and staff: receive new orders in real time with a refresh fallback; enforce authorized status transitions and timestamp changes. |
| OPS-07 / P0 | Order exceptions: reject/cancel with a reason; capture actor and timestamp; prevent invalid transitions and notify relevant views. |
| OPS-08 / P1 | Payments: record cash or integrate an approved payment provider. Verify provider callbacks and reconcile settlement; do not treat an unverified client response as paid. |
| OPS-09 / P1 | Analytics: display real orders, sales, visit and campaign data within tenant/branch scope; indicate unavailable or incomplete metrics explicitly. |
| OPS-10 / P2 | Inventory: record stock movements, link recipes or items to stock, and flag low stock. Exact inventory method is a later design decision. |

## Ordering boundary

A QR code identifies a table, not a customer identity or an authorization secret. Server-generated order/session credentials must protect private order data; table reassignment, duplicate submissions and simultaneous updates must be tested.

# 09 Functional requirements: smart context

The following IDs preserve the numbering in the supplied identification specification. They extend (rather than replace) the original OPS and ENG requirements.

| ID / Priority | Requirement and testable acceptance condition |
| --- | --- |
| FR-020 / P0 | Universal identification: duplicate scoped codes are rejected; renaming preserves internal UUID and historical links. |
| FR-021 / P0 | Product variants: two sizes of the same item resolve to distinct variant IDs, prices and order snapshots. |
| FR-022 / P0 | SCRE: valid entry token returns a validated context; invalid or cross-tenant tokens return no protected data. |
| FR-023 / P0 | Mode detection: table, takeaway and delivery links suggest the correct mode; ambiguous entry asks only for missing mode. |
| FR-024 / P0 | Table QR: each active table has its own revocable token; revoked tokens cannot initiate orders. |
| FR-025 / P0 | Dining sessions: closing a session revokes access; new diners receive a new session ID; simultaneous open attempts cannot create two active sessions for the same table. |
| FR-026 / P0 | Multi-customer ordering: two authorized guests can submit independently to one session; guests cannot access private records without permission. |
| FR-027 / P0 | Guest ordering: a guest can browse and submit an eligible order without account creation or marketing consent. |
| FR-028 / P0 | Progressive collection: dine-in asks for neither address nor compulsory phone; delivery requires confirmed destination and contact. |
| FR-029 / P1 | Saved destinations: authorized customers can save, choose, edit and delete addresses; delivery requires fresh confirmation. |
| FR-030 / P1 | Split billing: parallel payments cannot exceed remaining payable balance; reconciled allocations match the final bill. |
| FR-031 / P0 | Context conflicts: changing branch or mode clears incompatible fields and revalidates all cart lines and fees before submission. |
| FR-032 / P0 | Mode/branch availability: unavailable variants cannot be submitted even via a modified client request. |

## Dependencies

FR-020–024 and FR-032 underpin catalog and order creation; FR-025–028 and FR-031 underpin the P0 fulfillment journey. FR-029 and FR-030 follow the stable P0 checkout/session foundation.

# 10 Functional requirements: engagement

The retention layer is grounded in consent, verified menu data and auditable reward rules.

| ID / Priority | Requirement and acceptance condition |
| --- | --- |
| ENG-01 / P1 | CRM and consent: collect only necessary contact details; optional birthday; store channel, purpose, consent evidence and withdrawal. Guests may order without joining marketing. |
| ENG-02 / P1 | Welcome offers: configure terms, eligibility, expiry and limits; issue unique claims and prevent duplicate or expired redemption. |
| ENG-03 / P1 | AI menu assistant: retrieve published tenant menu facts, return item IDs and current prices, ask for confirmation before order submission; escalate unknown ingredients/allergens to staff. |
| ENG-04 / P1 | Feedback: collect private feedback and optionally offer a public review link to all eligible guests equally. No rewards for reviews and no review gating. |
| ENG-05 / P1 | Loyalty: append points earned, redeemed, expired or reversed in a ledger. Prevent double credits and negative balances unless an explicitly approved rule permits them. |
| ENG-06 / P2 | Campaigns: support eligible audience segments, templates, channel selection, scheduling, preview and approval. Check consent and suppression again at send time. |
| ENG-07 / P2 | Birthday and return reminders: schedule in the restaurant time zone; handle missing dates, expiry, quiet hours and frequency limits; prevent duplicate delivery. |
| ENG-08 / P2 | Referrals: issue unique codes, track qualifying completed visits and reject self-referrals or duplicate awards. |
| ENG-09 / P2 | Workflow builder: version triggers, conditions, delays and actions; support test, publish, pause, run history, retries and failure visibility. |

## AI safety boundary

The assistant is not a medical or allergy authority. It must not infer that a meal is safe, invent menu items or execute arbitrary commands. Use allowlisted tools, validated inputs and explicit checkout confirmation. A conventional menu and staff assistance remain available.

# 11 System architecture and integration



Proposed stack: familiar web technologies, a modular backend and a tenant-scoped relational database. Provider selection remains subject to evaluation.

| Layer | Proposed implementation |
| --- | --- |
| Customer / staff / admin UI | React + TypeScript + Vite; Tailwind CSS and shadcn/ui; mobile-first PWA. |
| Backend service layer | Supabase Auth, PostgreSQL, RLS, RPCs and Edge Functions for protected operations. |
| Context resolution | SCRE service validates token, branch, mode, session membership and missing fields; never trusts client hints as authorization. |
| Realtime and storage | Supabase Realtime for order updates with refetch fallback; scoped Storage for menu media. |
| Automation runtime | Transactional outbox, durable job queue, scheduler, idempotent workers and dead-letter handling. |
| AI integration | Server-side OpenAI API adapter with scoped menu retrieval, structured tools and usage limits. |
| Messaging | Brevo for email; WhatsApp Business API or another approved messaging provider. |
| Payments | Provider adapter; cash/manual records initially; Mobile Money and other integrations after validation. |
| Deployment | Vercel frontend; separate development, staging and production backend environments. |

## Service and event boundaries

Client → authenticated service/RPC → tenant-scoped database transaction → outbox event → worker → approved external adapter. Realtime updates are notifications, not the authoritative transaction record.

## Suggested backend contracts

| Operation / event | Responsibility |
| --- | --- |
| resolve_context / join_session | Validate QR or entry token, resolve mode and issue scoped guest/session credentials after authorization. |
| create_order / transition_order | Validate session, items, permissions, state and idempotency; commit order and event. |
| redeem_reward / claim_offer | Check eligibility and balances atomically; record immutable ledger or redemption. |
| order.completed / consent.withdrawn | Drive eligible rewards and jobs; suppress pending marketing on withdrawal. |
| payment webhook / message webhook | Authenticate callbacks, deduplicate provider event IDs, update verified status. |

Start as a modular monolith with explicit domain boundaries; split services only when real load or operational needs justify it. No scalability claim is validated yet.

# 12 Data model and business rules



Conceptual entities only; the physical SQL schema, constraints, indexes and migrations must be designed and reviewed before implementation.

| Domain | Proposed entities / relationships |
| --- | --- |
| Tenancy & identity | restaurants → branches → tables; users → memberships → role grants; qr_tokens → table. |
| Menu | menu_categories → menu_items → item_variants → modifiers; branch/mode availability, allergens and images scoped to tenant/branch. |
| Orders & payments | tables → dining_sessions → session_members; guest_sessions → orders → order_items; fulfillment_details, deliveries, bill_allocations, order_status_events, payments, payment_provider_events. |
| Customers & privacy | customers → customer_consents, visits, feedback; identity links, saved_destinations and data requests. |
| Offers & loyalty | offers → offer_claims → redemptions; loyalty_accounts → loyalty_ledger; referral_codes → referral_events. |
| Automation & messages | campaigns, segments, templates, workflow_versions, workflow_runs, jobs, outbox_events, message_deliveries. |
| Governance | audit_events, subscriptions, provider_configurations, export_requests and security events. |

## Data integrity rules

- Every tenant-owned record carries tenant scope; enforce cross-table scope with composite keys or equivalent constraints. Branch-scoped entities additionally validate branch ownership.
- Use integer minor units or fixed-precision decimals for monetary amounts; persist currency and historical unit prices on order items. Never use binary floating-point for totals.
- All sensitive mutations use authorized transactions. Unique constraints protect order idempotency, reward claims, provider events and workflow execution keys.
- Store time in UTC and render/schedule with the configured restaurant time zone. Define retention and deletion policies before production.
- Preserve order and reward history with explicit reversal/adjustment records instead of silently overwriting transaction history.

## Additional context integrity

Enforce at most one active dining session per table; validate session membership and mode-specific required fields at order creation. Use scoped foreign keys for product variants, branch and session. Bill allocations and payments must reconcile atomically. Never rely on QR possession for private data access.

## Isolation test

Create two independent tenants with different roles and branches. Attempt direct database, RPC, storage, realtime and administrative access across their boundary. All unauthorized operations must fail, including malicious changes to tenant identifiers.

# 13 Security, quality and reliability

These are proposed release gates, not a statement of current security or regulatory compliance.

| ID | Requirement / verification |
| --- | --- |
| NFR-01 | Enforce least privilege, server-side role checks and tenant isolation; deny by default. Test all exposed tables, RPCs and storage policies. |
| NFR-02 | Keep provider keys and privileged credentials server-side; rotate secrets, validate inputs and rate-limit sensitive endpoints and AI use. |
| NFR-03 | Log privileged actions with actor, tenant, target, action and timestamp; redact secrets and unnecessary personal data from logs. |
| NFR-04 | Require purpose-specific marketing consent; support withdrawal, access/export and deletion requests subject to lawful retention. Validate local privacy obligations before launch. |
| NFR-05 | Use reliable queued delivery with bounded retries, backoff, dead-letter visibility and idempotency. Check eligibility and consent at execution. |
| NFR-06 | Provide database backups and a documented restore exercise; establish recovery point and recovery time targets before pilot. |
| NFR-07 | Measure latency, uptime, error rates, AI cost and job lag. Proposed pilot target: menu p95 under 2 s on a defined test network; confirm in testing. |
| NFR-08 | Support keyboard navigation, accessible labels, contrast and responsive layouts; test on representative phones and low-bandwidth connections. |
| NFR-09 | Keep staging and production separate; use versioned migrations, CI checks, rollback plans and production access controls. |
| NFR-10 | Protect reviews and customer data: no review incentives, review gating, unsolicited marketing or unsupported allergen guarantees. |

## Release evidence

Required evidence: RLS and authorization test results, order concurrency tests, QR replay and session expiry tests, branch/mode conflict and guest privacy tests, payment sandbox results where integrated, consent and delivery tests, backup restore evidence, monitored error rates and documented incident escalation.

# 14 Delivery plan, validation and decisions

Phase gates are based on working capabilities, not promised calendar dates. Priorities may change after restaurant interviews and pilot feedback.

| Phase | Exit criteria |
| --- | --- |
| 0 — Product engineering | Approve scope, pilot market, brand, requirements, permissions, schema, UX and risk decisions. |
| 1 — Foundation | Repository, design system, CI, environments, migrations, tenant onboarding and isolation tests pass. |
| 2 — Operations | QR → context → menu → authorized guest order → kitchen → fulfillment works for enabled modes at a pilot branch; session isolation, duplicate, mode conflict and offline recovery tests pass. |
| 3 — Engagement | Consent, CRM, offers, AI menu, feedback, rewards and saved destinations, split billing and selected payment flows meet acceptance criteria. |
| 4 — Automation | Campaigns, scheduling, referrals, job retry/deduplication and unsubscribe tests pass. |
| 5 — Commercial launch | Pilot feedback resolved; security and legal review, monitoring, support, billing and rollout plan approved. |

## Decisions pending owner approval

- DineHere and intended domain dinehere.rw are approved. Initial target restaurants, market and local payment arrangements still require validation; domain ownership and trademark clearance remain unverified.
- SaaS subscription/pricing model, payment and messaging providers, localization and pilot success thresholds.
- Guest identification and visit attribution policy; reward economics, offer limits, data retention and restaurant support responsibilities.
- Final stack, physical database schema, deployment region, availability and recovery objectives. Decide delivery coverage, dispatch ownership, session authorization method, reference-code scope and billing policy.

## Source and limitations

Primary reference: “WhatsApp Video 2026-12-04 at 4.51.31 PM.mp4” (101.2 seconds), visual frames reviewed on 4 December 2026. The seven-stage lifecycle is visible in the video. Multi-tenancy, staff workflows, architecture, requirements and roadmap extend that concept as proposed in the project discussion. Audio narration and the displayed $1,407 sales claim were not independently verified; neither is used as market or revenue evidence. The v1.1 baseline additionally incorporates the supplied “Pasted text.txt” context and identification proposal (4 December 2026). Added engineering safeguards, interface behavior and acceptance tests are proposed specifications. No implementation or pilot results are established.

# 15 Brand, routes and requirement governance

| Decision | Baseline |
|---|---|
| Product | DineHere (approved) |
| Intended canonical URL | https://dinehere.rw; www alias proposed to redirect to apex |
| Slogan | Better dining starts here. (approved) |
| Palette | #F4511E, #181818, #FFFFFF (approved) |
| Typography | Plus Jakarta Sans and Inter (approved) |
| Mark | All Modes fast-service food bag (approved concept; raster reference) |
| Iconography | Lucide direction proposed in DH-02 / DH-03 |

**Workflow:** Entry URL → Context resolver → Authorized cart → Fulfillment → Consent-based retention

A restaurant slug is public and mutable; immutable UUIDs are the identity. Reserve system path segments; redirect retired slugs only when safe. Use opaque tokens for table QR, referral and guest order access. Public product pages do not authorize orders. Do not expose a private session or contact data in a URL.

P0 may include restaurant-managed delivery only for explicitly enabled, serviceable branches. Live courier network, marketplace discovery, integrated payment and fiscal-invoicing providers are gated enhancements; do not imply any integration is live. Offline browsing is not offline order acceptance.

All 32 functional IDs and ten NFR IDs remain stable. DH-05 through DH-12 specify implementation contracts and verification. Changes to requirements need impact analysis, product-owner approval, migration/test updates and a version increment. DH-13 to DH-15 define commercial assumptions, compliance checks and pilot operations.

References: ARS Master PRD v1.1 (4 Dec 2026), DineHere project decisions (4 Dec 2026), and approved brand selections. For current regulatory checkpoints see DH-14.

---
DineHere | Better dining starts here. | Controlled draft
