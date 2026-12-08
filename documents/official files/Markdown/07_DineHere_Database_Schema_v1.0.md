# DineHere — Database Architecture & Schema

**DH-07 | v1.0 | 4 December 2026 | Draft specification; proposed**

**Better dining starts here.** · dinehere.rw

Responsible function: Data engineering (proposed).

## Introduction

Specifies a relational PostgreSQL design, tenant-safe keys, transaction boundaries and migration order. This is a conceptual and physical-schema blueprint with representative SQL, not a migration that has been executed or certified production-ready.

## Document map

- 01 Entity relationships and data conventions
- 02 Data dictionary: foundation and catalog
- 03 Data dictionary: ordering and money
- 04 Data dictionary: engagement, workflows and governance
- 05 Representative physical DDL
- 06 Transactions, RLS and indexing
- 07 Migration, retention and recovery

# 01 Entity relationships and data conventions

Each tenant represents one restaurant business; branches are physical service locations. All tenant-owned tables have non-null tenant_id. Every branch-scoped foreign key also checks that the branch belongs to the tenant. Use UUID primary IDs internally, separate scoped readable codes, created_at/updated_at timestamptz, created_by where relevant, optimistic version on mutable aggregates, archived_at for retired catalog assets. Store currency code and integer minor-unit amounts (RWF zero-decimal); use bigint and checked nonnegative values. Timestamps stored UTC; branch timezone defaults to Africa/Kigali only where approved.

| Scope | Unique constraint example |
|---|---|
| Platform | tenants.slug, tenants.code |
| Tenant | (tenant_id, branch.code), (tenant_id, product.code), (tenant_id, order.code) |
| Branch | (tenant_id, branch_id, table.code) |
| Product | (tenant_id, product_id, variant.code) |
| Event | (provider, provider_account_id, external_event_id) |
| Idempotency | (tenant_id, principal_key, operation, idempotency_key) |

Do not derive IDs from counts. Use sequence or locked counter for reference codes; UUID unchanged after rename. Never reuse retired codes. Store QR token digests (high entropy, at least 128 bits random), not sequential table references. Index foreign keys and lookup predicates explicitly.

# 02 Data dictionary: foundation and catalog
Notation: PK=primary key; FK=foreign key; UQ=unique. All tenant entities include tenant_id; listed fields are the core specification, not exhaustive SQL.

| Table | Core columns / relationships | Key constraints |
|---|---|---|
| tenants | id UUID PK, slug, code, name, status, currency, timezone | slug/code UQ; status validated |
| branches | id, tenant_id FK, code, name, address, timezone, enabled_modes, status | UQ tenant+code; UQ tenant+id |
| profiles | user_id FK auth, display_name, locale | Own profile policy; no role fields trusted |
| memberships | id, tenant_id, user_id, state, version | UQ tenant+user; revoke timestamp |
| role_grants | membership_id, role_key, scope_type, branch_id nullable | Valid scope; branch matches tenant |
| invitations | id, tenant, recipient_digest, grant_spec, token_hash, expires_at, used_at | One-use token, scoped delegation |
| categories | id, name, sort_order, published | Tenant scope; archive not hard-delete in use |
| products | id, category_id, code, name, description, ingredients, allergen_status, media_id, published_at | Tenant+code UQ; approved content |
| variants | id, product_id, code, name, base_price_minor, currency, enabled | Product scoped UQ; price ≥0 |
| branch_offers | branch_id, variant_id, mode, price_override_minor, available, version | UQ branch+variant+mode |
| modifier_groups / options | group ID, min/max, option ID, price_delta, availability | Min≤max; allowed variant mapping |
| media_assets | id, storage_key, rights_status, mime, width, height | Private draft; public approved asset |
| tables | id, branch_id, code, label, capacity, active | Tenant+branch+code UQ |
| qr_entries | id, table_id nullable, branch_id, mode_hint, token_hash, revoked_at | Token hash UQ; scope checks |

# 03 Data dictionary: ordering and money
| Table | Core columns / relationships | Key constraints |
|---|---|---|
| dining_sessions | id, table_id, branch_id, state, opened_by, expires_at, closed_at, version | One live session per table |
| session_members | id, session_id, principal_key, credential_hash, expires_at, revoked_at | UQ session+principal; no foreign party access |
| guest_sessions | id, credential_hash, expires_at, locale, tenant_id | Minimized; hashed token; rotation |
| orders | id, branch_id, code, mode, session_id nullable, participant_id, customer_id nullable, state, currency, totals, version | Mode-specific fields; tenant+code UQ |
| order_items | id, order_id, variant_id, name_snapshot, qty, unit_minor, modifier_snapshot, line_total_minor | Qty>0; immutable snapshot after submit |
| order_status_events | id, order_id, from_state, to_state, actor, reason, at, version | Append only; UQ order+version |
| fulfillment_details | order_id PK/FK, pickup_time, destination_id or address_snapshot, contact_ciphertext | Mode validated; minimum disclosure |
| deliveries | id, order_id, courier_grant_id, quote_minor, status, proof_ref, completed_at | One active delivery per order, state guard |
| bills | id, session_id or order_id, currency, due_minor, version, state | One source, balance reconciliation |
| bill_allocations | id, bill_id, payer_ref, order_item_id nullable, allocated_minor, state | Sum settled/held ≤ payable in transaction |
| payment_intents | id, bill_id, provider, external_ref, amount_minor, state, idempotency_key | Scoped provider reference UQ |
| payments / ledger_entries | id, bill_id, intent_id, amount_minor, entry_kind, occurred_at, actor | Append only; adjustments explicit |
| provider_events | provider, account_id, event_id, payload_digest, processed_at, result | UQ provider/account/event; no raw sensitive payload logs |
| idempotency_records | principal_key, operation, key, request_digest, response_ref, expires_at | UQ scope; mismatch conflict |

Order state is independent of payment state. Delivery contact and destination can be stored in protected tables; avoid duplicating personal data in status logs. Snapshot product names, prices, modifier prices, discount and tax basis at order confirmation. Calculate totals on server. Bill locking and unique payment events prevent overpayment; refunds are separate ledger entries, never destructive updates.

# 04 Data dictionary: engagement, workflows and governance
| Table family | Key columns and invariants |
|---|---|
| customers / identity_links | Tenant-specific customer UUID, verified contact reference, source, linked account; no silent cross-tenant merge |
| customer_consents | Customer, purpose, channel, granted/withdrawn, evidence version, timestamp; latest valid state authoritative |
| saved_destinations | Customer, encrypted/minimized address and coordinates, label, deletion marker; ownership checked |
| visits / feedback | Completed visit/session or order, customer if identified, verified event ID; feedback moderated independently of review link |
| offers / claims / redemptions | Rule version, eligibility window, cap, claim token digest; UQ qualifying redemption and lock offer cap |
| loyalty_accounts / loyalty_ledger | Customer/tenant, earned/redeemed/reversed/expired signed points, source event; no duplicate source, balance guard |
| referral_codes / referral_events | Referrer, code hash, qualifying visit, reward state; no self-referral, UQ qualifying reward |
| campaigns / segments / templates | Tenant, definition, approved version, schedule, channel, state; immutable sent version |
| workflow_versions / runs | Trigger, condition/action graph, published version, trigger event, run state; UQ version+event |
| outbox_events / jobs | Aggregate, event type, payload ref, available_at, lease_until, attempt, state, dedupe key; bounded retries |
| message_deliveries | Job, recipient reference, provider ID, status, suppression reason, consent check timestamp |
| audit_events / security_events | Actor, action, scope, object, outcome, correlation ID, at; append-only; redacted |
| subscriptions / provider_config | Tenant, plan version, entitlement, state, secret reference; secrets not exposed |
| data_requests / export_requests | Subject, verified identity, scope, deadline, disposition, expiring artifact; audit |
| inventory_items / movements | Unit, quantity fixed precision, recipe relation, reason, source, adjustment ledger; later P2 |

# 05 Representative physical DDL
```sql
create table tenants (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  code text not null unique,
  name text not null,
  status text not null check (status in ('active','suspended'))
);
create table branches (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null references tenants(id),
  code text not null,
  name text not null,
  unique (tenant_id,id), unique (tenant_id,code)
);
create table restaurant_tables (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null,
  branch_id uuid not null,
  code text not null,
  unique (tenant_id,branch_id,id),
  unique (tenant_id,branch_id,code),
  foreign key (tenant_id,branch_id)
    references branches(tenant_id,id)
);
create table dining_sessions (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null, branch_id uuid not null,
  table_id uuid not null,
  state text not null check (state in
    ('open','active','closing','closed')),
  opened_at timestamptz not null default now(),
  foreign key (tenant_id,branch_id,table_id)
    references restaurant_tables(tenant_id,branch_id,id)
);
create unique index one_live_session
  on dining_sessions(tenant_id,branch_id,table_id)
  where state in ('open','active','closing');
```
Illustrative only: the table name restaurant_tables maps to the conceptual tables entity; actual migration adds timestamps, grants, RLS, indexes, reference constraints, state transition routines, membership checks and test fixtures. Composite foreign keys must reference declared unique columns. Do not expose these tables until policies and privileges pass negative tests.

# 06 Transactions, RLS and indexing
| Operation | Transaction invariant |
|---|---|
| Open / close session | Lock table/session; validate state; revoke participant access at close |
| Create order | Lock or compare relevant availability/quote; validate session; insert header, lines, event, outbox and idempotency atomically |
| Payment apply | Lock bill; deduplicate provider event; check currency, amount, remaining due; append ledger + outbox |
| Reward redemption | Lock account and offer cap; check points and eligibility; insert one redemption + ledger |
| Job lease | Claim available rows with lock/skip locked or equivalent; lease expiry recovery; stable external idempotency |

Enable RLS and deny by default on exposed tenant tables. Public menu uses narrow published views/API; guests use scoped backend endpoints. Authenticated policy evaluates live membership and branch grant; service credentials server only. Use security-definer functions only when necessary, explicit search_path, schema qualification, restricted EXECUTE and internal authorization. Test RLS as real guest/staff roles, not table owner. Index (tenant_id,branch_id,state,created_at), (tenant_id,customer_id,occurred_at), published variants, due jobs (state,available_at); measure with query plans rather than indiscriminate indexing. Partition audit/event tables only after measured growth.

# 07 Migration, retention and recovery
Migration sequence: tenancy/auth and roles → catalog/tables → sessions/guest → orders/events/outbox → billing and providers → CRM/consent → loyalty/workflows → analytics/operations. Each migration review includes down/forward-fix plan, lock impact, data backfill, constraints validation, RLS grants, test fixtures and backup. Use expand/backfill/contract for breaking changes. Never modify an applied migration. Retention schedules require legal approval (DH-14); avoid cascade deletes of financial and audit history. De-identify where appropriate; delete lawful subject records and expire backup copies under documented policy. Test point-in-time or snapshot restore before live pilot. Validate per-tenant data export, restoration isolation and reconciliation. Physical schema remains proposed; no database has been provisioned or migrated.

---
DineHere | Better dining starts here. | Controlled draft
