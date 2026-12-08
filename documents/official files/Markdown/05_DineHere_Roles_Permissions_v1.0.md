# DineHere — User Roles & Permissions Specification

**DH-05 | v1.0 | 4 December 2026 | Draft specification; proposed**

**Better dining starts here.** · dinehere.rw

Responsible function: Security & product (proposed).

## Introduction

Defines least-privilege authorization across guest, restaurant, branch, staff and platform scopes. Navigation is not a security boundary: every request must be evaluated server-side, including data exports, storage and realtime subscriptions.

## Document map

- 01 Identity and authorization model
- 02 Permissions matrix
- 03 Sensitive actions and platform permissions
- 04 Membership and session lifecycle
- 05 Field-level boundaries and operational examples
- 06 Verification and governance

# 01 Identity and authorization model
**Workflow:** Authenticate / guest token → Resolve tenant & branch → Check membership → Check permission & resource → Allow or deny + audit
An authenticated user may have memberships in multiple tenants; a selected workspace is a convenience, not proof of permission. A guest credential belongs to one participant and permitted session or order. Access uses a stable permission key plus resource scope, account state, membership status and operation conditions. Default deny. Authorization must never derive solely from a readable reference or client-provided role.

| Principal | Scope | Purpose |
|---|---|---|
| Anonymous visitor | Published public menu only | Browse without account |
| Guest participant | Own authorized session/order | Submit eligible orders, view own status |
| Registered customer | Own profile and tenant-linked history | Addresses, rewards, consent and own orders |
| Owner | Tenant, branches, billing | Governance and delegation |
| Manager | Assigned branches / tenant grants | Menu, operations, staff scheduling and reporting |
| Waiter | Assigned branch, authorized session | Table/service/order handoff |
| Kitchen | Assigned branch/station | Preparation and availability signals |
| Cashier | Assigned branch, settlement limits | Record cash, verify payment, refund requests |
| Courier | Assigned delivery only | Minimal contact/destination and delivery status |
| Platform support | Case-scoped, time-limited access | Troubleshooting, no ambient CRM access |
| Platform admin | Platform governance | Tenant provisioning, feature flags, audited actions |
| Worker | Purpose-limited service identity | Background jobs, provider event processing |

# 02 Permissions matrix
Legend: A = allowed in own authorized scope; C = conditional or explicitly granted; — = denied. Customer/guest scope is own only. Owner cannot access other tenants; platform admin has no automatic unrestricted tenant-data browsing.

| Action / permission | Guest | Customer | Owner | Manager | Waiter | Kitchen | Cashier | Courier |
|---|---|---|---|---|---|---|---|---|
| menu.read_public | A | A | A | A | A | A | A | A |
| menu.manage | — | — | A | C | — | — | — | — |
| branch.manage | — | — | A | C | — | — | — | — |
| staff.invite / revoke | — | — | A | C | — | — | — | — |
| table.manage / QR.rotate | — | — | A | C | — | — | — | — |
| session.open / close | — | — | A | C | C | — | C | — |
| session.join | C | C | — | — | — | — | — | — |
| order.submit | C | C | C | C | C | — | C | — |
| order.read_own | A | A | — | — | — | — | — | — |
| order.read_branch | — | — | A | A | A | C | A | — |
| order.accept / reject | — | — | A | A | C | C | — | — |
| kitchen.update | — | — | C | A | C | A | — | — |
| payment.record_cash | — | — | C | C | — | — | A | — |
| payment.refund | — | — | C | C | — | — | C | — |
| delivery.update_assigned | — | — | C | C | — | — | — | A |
| crm.read | — | — | A | C | — | — | — | — |
| campaign.publish | — | — | A | C | — | — | — | — |
| analytics.read | — | — | A | C | — | — | C | — |
| customer.export | — | — | C | C | — | — | — | — |
| own.consent / address | C | A | — | — | — | — | — | — |

# 03 Sensitive actions and platform permissions
| Operation | Required control |
|---|---|
| Owner transfer | Reauthenticate, confirm new owner, ensure last active owner remains, revoke old grants atomically |
| Privileged invitation | One-use expiring token, intended recipient binding, no invite above grantor's authority |
| Refund / manual adjustment | Branch role plus configured limit; above threshold manager approval; reason and append-only ledger |
| Customer export | Explicit export grant, scope and purpose, reauth, expiring download, audit |
| Provider configuration | Owner only or delegated finance admin, server-side encrypted secrets, test before activation |
| Platform support | Case ID, restaurant authorization where appropriate, time limit, minimum fields, audit and termination |
| Tenant suspension | Platform admin + reason, review path; restrict new actions without destroying records |
| Worker execution | Dedicated credentials, narrow job type, server-side scope revalidated, no broad client token |

Platform permission keys: tenant.provision, subscription.manage, platform.audit.read, support.case.manage, support.access.request, support.access.approve, incident.manage, feature_flag.manage. Separate support authorization from platform billing. Emergency access must be exceptional, reasoned, logged and retrospectively reviewed; no hidden impersonation.

# 04 Membership and session lifecycle
**Workflow:** Invite → Accept → Active → Suspend or revoke → Reinvite if approved
Store role grants with tenant/branch references and permission version. A membership may have multiple compatible branch grants; deny revoked or suspended membership even if JWT claims are stale. On revocation, invalidate applicable sessions or enforce fresh membership checks at every protected write/read; close realtime subscription and signed download access. Use MFA for privileged roles before production. Verify branch belongs to tenant with composite constraints. Never allow user to self-escalate by updating a profile or token metadata.

Dine-in: QR is entry context, not authorization. Staff opens session and authorizes joining using scoped short-lived challenge or approval. Participant credential cannot read other guests' contacts or past sessions. Shared bill view requires authorized group membership and policy; show only necessary bill details. Staff closing session atomically invalidates join access, blocks new orders and preserves lawful history.

# 05 Field-level boundaries and operational examples
| Role | Can see | Must not see |
|---|---|---|
| Kitchen | Item, variant, modifiers, preparation notes, order/table ID | Contact, marketing consent, payment credentials |
| Waiter | Table, current order, service requests, session status | Bulk CRM, financial exports, prior parties' private details |
| Cashier | Bill, payable amount, payment references, reconciliation | Full card details, unrelated customer marketing data |
| Courier | Assigned destination, contact necessary for delivery, instructions | Other orders, full customer history, saved address list |
| Restaurant owner | Own tenant's authorized operational and customer data | Other tenants, platform secrets |
| Support | Masked case-related fields by default | Arbitrary tenant database access |

Example: Manager of branch BR-001 tries to mutate BR-002 menu availability. Deny unless an explicit BR-002 grant exists. A guest scans a photo of Table 12's QR after a previous session closed: menu may open, but order history and bill are inaccessible. Courier completing another delivery by swapping URL ID receives indistinguishable denial.

# 06 Verification and governance
Tests must include anonymous access, tenant A vs tenant B, branch boundary, guest replay, revoked membership with stale token, invalid invite, last owner, staff self-escalation, mixed-role grants, storage signed URL expiry, realtime cross-branch subscription, admin case expiry, refund threshold and export authorization. Run with real policy enforcement, not privileged database role. Log actor, action, scope, target, result and correlation ID without raw secrets. Update matrix and permission registry in the same change; review grants quarterly and at departure. DH-07 defines relational scope and DH-08 defines enforcement and audit controls. This matrix is proposed, not an implemented access policy.

---
DineHere | Better dining starts here. | Controlled draft
