# DineHere — Legal, Privacy & Compliance Framework

**DH-14 | v1.0 | 4 December 2026 | Draft specification; proposed**

**Better dining starts here.** · dinehere.rw

Responsible function: Legal / privacy owner (proposed).

## Introduction

Defines the compliance work required before handling real customer data or commercial payments in Rwanda. This is an internal planning framework, not legal advice or a finalized public privacy policy or contract. Qualified local review is a launch gate.

## Document map

- 01 Legal and regulatory readiness
- 02 Personal-data inventory and purpose controls
- 03 Data rights and retention workflow
- 04 Vendor, hosting and breach governance
- 05 Merchant agreement and customer policy checklist
- 06 Compliance evidence register

# 01 Legal and regulatory readiness
| Area | Evidence / action before launch |
|---|---|
| Business registration and contracts | Establish legal entity, contracting party, tax registration and responsibility for restaurant services; obtain professional review |
| Name and domain | Verify ownership of dinehere.rw, DNS, trademark clearance and permitted logo use; do not claim registration |
| Personal data | Determine controller/processor roles, register with Rwanda supervisory authority, maintain data inventory and lawful purpose [1] |
| Storage and transfer | Verify data residency for database, storage, backups, logs, AI and messaging; obtain necessary external storage/transfer authorization [2] |
| Electronic invoicing | RRA guidance identifies EIS/EBM obligations for VAT-registered taxpayers; confirm applicable requirements and approved integration for each merchant [3] |
| Payments | Verify provider license, merchant settlement, fees, refunds and regulatory obligations; avoid custody without authorization [4] |
| Public reviews | No incentivized or selectively solicited positive reviews; follow platform policy [5] |

Rwanda Law No. 058/2021 of 13/10/2021 governs personal data and privacy; DPO guidance describes registration obligations and storage restrictions. The applicable legal role must be determined for each processing purpose. DineHere may act as processor for merchant orders, and controller for its own accounts, support and billing; confirm with counsel and document contracts. Registration alone does not prove compliance.

# 02 Personal-data inventory and purpose controls
| Data | Purpose / access | Proposed handling (retention subject to approval) |
|---|---|---|
| Public restaurant menu | Discover / order | Published with merchant approval; archive old versions |
| Guest credential / table | Authorized order and session | Short-lived; revoke at closure; purge expired token records per policy |
| Customer account / verified contact | Own profile and service | Collect minimum; no mandatory account for eligible guest orders |
| Delivery destination/contact | Fulfill delivery | Assigned personnel only; no kitchen or unrelated CRM exposure |
| Order/payment record | Operations, settlement, statutory record | Retain required financial records; separate optional personal fields |
| Consent and suppression | Purpose/channel authorization | Preserve evidence and suppression as lawfully necessary |
| Optional birthday | Birthday offer | Collect only month/day if sufficient; optional; withdrawal supported |
| AI conversation | Menu assistance | Minimize prompt data; do not send address/phone by default; retention reviewed |
| Audit/security log | Accountability and security | Redacted; restricted; retention and legal hold defined |
| Staff records | Access and administration | Tenant scope, role-based access, departure revocation |

No sale of customer data as business model. No cross-tenant customer profiling by default. Determine lawful basis per purpose; consent for optional marketing is separate from transactional service. Provide privacy notice at collection, in accessible language; consent records include purpose, channel, text version, time, method, actor/subject, withdrawal. Do not use prechecked marketing boxes or require email/birthdate to browse.

# 03 Data rights and retention workflow
**Workflow:** Request received → Verify identity → Locate scoped records → Review lawful exceptions → Respond / audit
Provide access, correction, deletion and other applicable data rights through verified request channel; route merchant-controlled data to correct controller. Minimize identity proof and never disclose unrelated records. Track request ID, received time, subject, scope, due date, assigned owner, evidence, disposition and delivery method. Use expiring encrypted exports; log access. Deletion may not remove legally required transaction records; separate identifiers, anonymize where lawful and explain any retained categories. Set retention periods by category based on legal obligations and necessity; review backups, vendors and suppression records. Do not promise immediate physical deletion from all backups if untrue.

# 04 Vendor, hosting and breach governance
Maintain subprocessor inventory: purpose, data categories, locations (including backup/logs), access rights, transfer mechanism/authorization, retention, security review, DPA, deletion and incident commitments. Obtain necessary authority before personal data leaves Rwanda; validate cloud configuration and provider contracts. If not possible, use lawful local infrastructure or defer affected capability. Never assume an overseas cloud region is acceptable because it is encrypted.

DPO states a controller must notify the supervisory authority within 48 hours after awareness of a personal data breach [6]. Establish immediate internal escalation and processor-to-controller notice; verify detailed statutory reporting and subject notification obligations with counsel. Maintain incident timeline, facts, affected categories, mitigation, communications, decision log and corrective actions. Preserve evidence securely; do not delay legal review until root cause is fully known. See DH-08 and DH-15.

# 05 Merchant agreement and customer policy checklist
| Document / clause | Required content before publication |
|---|---|
| Merchant terms | Legal parties, scope, onboarding, merchant menu accuracy and allergen responsibility, fees, term, cancellation, service limitations, data roles, support, dispute resolution |
| Data processing agreement | Instructions, confidentiality, subprocessors, security, breach, rights requests, deletion/return, audit, transfer and storage terms |
| Customer terms | Restaurant as food provider, order formation, availability, delivery/pickup, fees, payment/refund, complaint path, age restrictions where relevant |
| Privacy notice | Controller/contact, purposes, categories, lawful basis, recipients, transfers, retention, rights, complaints and contact |
| Cookie / device notice | Necessary session and cart storage, optional analytics choices, duration and controls |
| Cancellation/refund policy | Before/after acceptance rules, restaurant approval, provider timing, partial refund, disputes and escalation |
| SLA / support | Actual measured commitments, maintenance, exclusions, escalation and remedies; no unstaffed 24/7 claims |
| Marketing / review policy | Consent, opt-out, frequency, no deceptive promotions, no review incentives or review gating |

Public legal text requires named legal entity, contacts, governing law, actual providers and agreed commercial terms. This framework intentionally does not invent those facts. Food safety and allergen responsibility remain with restaurant; AI must escalate uncertainty and avoid guarantees. Payment provider and RRA approved invoicing details must be validated before enabling live settlement. Receipts are not falsely labeled statutory fiscal invoices.

# 06 Compliance evidence register
Assign named legal/privacy owner before live processing. Maintain register of registration/authorization certificates, DPA and subprocessor records, notice versions, consent tests, rights request procedure, retention schedule, tax/fiscal review, payment license checks, incident drill, accessibility review and signed restaurant agreement. Mark each pending, approved with evidence or blocked. No production personal data, marketing or payments before relevant controls and approvals are verified. Reassess after adding a provider, data purpose, country, new role, AI tool or payment flow.

Sources (accessed 4 Dec 2026): [1] Rwanda DPO registration https://dpo.gov.rw/dpp-law/registration-of-a-data-controller-and-a-data-processor ; [2] Rwanda DPO storage/transfer https://dpo.gov.rw/dpp-law/sharing-transferstorage-and-retention-of-personal-data ; [3] RRA VAT guidance https://www.rra.gov.rw/en/domestic-tax-services/value-added-tax/default-title ; [4] BNR payment oversight https://www.bnr.rw/paymentsystems ; [5] Google Maps contribution policy https://support.google.com/contributionpolicy/answer/7400114 ; [6] Rwanda DPO obligations https://dpo.gov.rw/dpp-law/obligations-of-the-data-controller-and-the-data-processor .

---
DineHere | Better dining starts here. | Controlled draft
