# DineHere — Security Architecture Document

**DH-08 | v1.0 | 4 December 2026 | Draft specification; proposed**

**Better dining starts here.** · dinehere.rw

Responsible function: Security (proposed).

## Introduction

Defines the security controls and assurance gates for a multi-tenant restaurant service. Security is a property to verify through tests and operational evidence, not a feature claim. The controls below are proposed requirements, including legal hosting gates in DH-14.

## Document map

- 01 Trust model and critical assets
- 02 Threat model and mitigations
- 03 Authentication, authorization and data isolation
- 04 Payment, AI and marketing safeguards
- 05 Logging, incident response and recovery
- 06 Security release checklist

# 01 Trust model and critical assets

Assets: tenant menus and orders, guest/session credentials, customer contact/destination/consent, financial ledgers, provider secrets, audit logs, deployment credentials and restaurant reputation. Threat actors include unauthenticated internet clients, malicious customers, compromised staff accounts, curious tenants, fraudulent webhook senders and overly privileged operators. All network/client inputs untrusted; separate public, authenticated, guest, staff, privileged and worker trust contexts. Treat provider callback as untrusted until verified.

# 02 Threat model and mitigations
| Threat / failure | Preventive control | Verification |
|---|---|---|
| Cross-tenant ID swap | Scoped foreign keys, authorization, RLS, storage policies | A/B tenant negative tests for every endpoint |
| QR replay or remote scan | Opaque revocable token, staff join challenge, short credential expiry | Scan copied QR; no private bill access |
| Guest session hijack | High entropy secrets, hash at rest, Secure/HttpOnly cookies or scoped credentials, revocation | Expired/revoked/wrong-scope token fails |
| Duplicate order or reward | Idempotency key, request digest, unique event, transactional lock | Concurrent repeated submits |
| Price or bill tampering | Server quote + canonical calculation, immutable snapshots | Modified client amount rejected |
| Fake payment success | Signature and timestamp validation, amount/currency/merchant checks, event dedup | Invalid signature/replay/mismatch sandbox |
| Privilege escalation | Live grant checks; admin MFA; no self-assigned roles | Attempt invite above permission, revoke stale token |
| XSS / injection | Parameterized SQL, validation, safe rendering, CSP, sanitization | Stored menu HTML / injection fixtures |
| CSRF / cross-origin | Same-site cookie strategy, origin checks, anti-CSRF where cookie auth | Forged POST rejected |
| Data exfiltration | Field minimization, signed downloads, scoped export and audit | Guest/staff unable to export CRM |
| Abuse and denial | Rate limits, quotas, timeouts, bounded payloads, circuit breakers | Burst tests; service degradation controlled |
| AI prompt injection | Treat menu/user text as data; constrained tools; no secrets or direct SQL | Malicious dish description cannot bypass policy |
| Supply chain | Lockfile, SCA, pinned CI, secret scanning, review | CI blocks critical unresolved defects |

# 03 Authentication, authorization and data isolation
Require staff sign-in, verified invite, session expiration, privileged MFA and revocation. Prefer established auth provider rather than custom password hashing. Guest checkout has purpose-limited identity; never use shared anonymous account with broad access. JWT validation checks issuer, audience, expiry; authorization checks live membership for protected actions. Tenant selection does not authorize. Apply least privilege to REST, RPC, database, object storage, event channels and background workers. Disable unnecessary public schema grants and audit security-definer functions. Test exported APIs and subscriptions under both allowed and denied principals.

Data protection: TLS in transit; encrypt managed storage and backups; field-level encryption for sensitive contact/destination where threat assessment warrants; separate keys, rotation and access control. Do not log raw QR secrets, guest tokens, phone, address, full prompt or payment credentials. Encrypted secrets remain server-side; never put service-role, AI or payment secret in public environment variables. Restricted ops access and documented break-glass procedures; audit and review privileged actions.

# 04 Payment, AI and marketing safeguards
Never collect/store full card data or MoMo PIN. Licensed provider hosted checkout; validate merchant and amount/currency before success. Payment intent state distinct from order state; late/out-of-order events reconcile. Manual cash recording requires cashier grant and audit; refunds subject to limits and reconciliation. Fiscal receipt not implied by order summary (DH-14).

AI reads tenant-approved published data only, using allowlisted retrieval tools and scoped arguments. It cannot decide authorization, alter price, issue refund or submit without verified customer confirmation. Unknown allergens escalated to staff; no absolute dietary safety guarantee. Limit requests, tokens, cost and context. Keep personal information out of prompts unless approved and lawful. Test prompt injection, hallucinated product and unsupported allergen claims.

Marketing: opt-in per purpose/channel; suppress immediately on withdrawal; no incentivized reviews or review gating. Re-check consent at send time, frequency cap, quiet hours, expiry and provider policy. Disallow cross-tenant audience exports. Review requests are independent of rewards.

# 05 Logging, incident response and recovery
| Evidence / control | Owner action |
|---|---|
| Audit log | Record actor, scope, object, action, reason, timestamp, outcome and correlation ID; protect integrity |
| Alerts | Track repeated deny, failed staff login, abnormal refund, mismatch, job backlog, elevated 5xx |
| Incident severity | SEV1: tenant leak, funds inconsistency or major outage; SEV2: significant branch disruption; SEV3: limited defect |
| Containment | Disable affected route, revoke keys/tokens, pause jobs; preserve evidence; keep scope explicit |
| Recovery | Restore verified backup, reconcile payments/orders, reopen in stages, monitor repeat incident |
| Privacy | Notify designated controller/compliance lead immediately; follow legal notification schedule and document timeline |

**Workflow:** Detect → Triage / contain → Preserve evidence → Notify / recover → Review & fix
Proposed internal escalation immediately for SEV1 and within one hour for SEV2 during pilot coverage. No false promise of 24/7 staffing. Incident commander records timeline, affected systems/tenants and decisions. Rwanda breach deadlines and cross-border obligations in DH-14 require qualified review. Exercise backup restore with encrypted backups and isolated environment; verify counts, balances, access policy and reissued credentials. Proposed RPO/RTO in DH-06 must be validated; stronger transactional recovery before live payments.

# 06 Security release checklist
| Gate | Required evidence |
|---|---|
| Tenant / branch isolation | Negative tests on all exposed data surfaces and roles |
| Guest / QR | Revoked token, copied QR, close/join/submit race tested |
| Payment | Provider sandbox signature, duplicate, mismatch, timeout and refund tests |
| Code security | Dependency/secret scan, code review, input validation, CSP and headers review |
| Data protection | Registration/hosting approvals, retention, consent, subject request and provider contracts |
| Recovery | Restore rehearsal, operational rollback and incident contacts |
| Operational readiness | Audit query and alert tests, support authorization and least-privilege review |

No launch with unresolved critical or high-risk isolation/payment failures. Document lower-risk accepted exceptions with owner, mitigation, expiry and review. Security tests and threat model are living artifacts; refresh after schema changes, new providers, roles, AI or data flows.

References: https://supabase.com/docs/guides/realtime/authorization ; Google Maps review policy https://support.google.com/contributionpolicy/answer/7400114 ; Rwanda DPO obligations https://dpo.gov.rw/dpp-law/obligations-of-the-data-controller-and-the-data-processor .

---
DineHere | Better dining starts here. | Controlled draft
