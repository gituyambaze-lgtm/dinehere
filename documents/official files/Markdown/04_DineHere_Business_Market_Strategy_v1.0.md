# DineHere — Business Model & Market Strategy

**DH-04 | v1.0 | 4 December 2026 | Draft specification; proposed**

**Better dining starts here.** · dinehere.rw

Responsible function: Commercial (proposed).

## Introduction

Sets out a Rwanda-first market hypothesis and a testable business model for DineHere. It is a strategy draft, not validated demand, a committed pricing schedule or a revenue guarantee. Financial scenarios are separated in DH-13.

## Document map

- 01 Market problem and customer segments
- 02 Competitor and alternative analysis
- 03 Business model canvas
- 04 Go-to-market and activation
- 05 Measurement and experiments
- 06 Risks, strategic choices and approvals

# 01 Market problem and customer segments
Restaurants often combine paper menus, cash handling, messaging apps, third-party delivery and separate accounting systems. DineHere hypothesizes that a single context-aware workflow will reduce order-entry effort and improve service visibility. Validate this locally rather than assuming every venue has the same problem.

| Segment | Buyer / users | Pain hypothesis | Initial offer |
|---|---|---|---|
| Independent cafes | Owner / barista, cashier | Repeated orders, price updates, pickup | QR menu + pickup queue |
| Casual dining | Owner / manager, waiters, kitchen | Table errors, slow handoff, repeat visits | Table QR + live orders + kitchen |
| Multi-branch restaurants | Operations manager | Inconsistent menu, staff and reporting | Branch controls + consolidated reports |
| Hotels / hospitality | F&B manager | Mixed venues and guest workflows | Later discovery; no hotel PMS scope at MVP |
| Delivery-only kitchens | Operator / dispatcher | Dispatch and status coordination | Validate serviceable restaurant-owned delivery later |

Beachhead proposal: owner-managed restaurants and cafes in Kigali with existing smartphones or tablets, recurring customers, a manager willing to champion onboarding and a manageable menu. Screen for reliable kitchen workflow, power/internet fallback and ability to handle payments and fiscal receipts. Start with a few branches rather than a broad marketplace.

# 02 Competitor and alternative analysis
| Alternative | Publicly described capabilities / behavior | DineHere response to test |
|---|---|---|
| Meza Rwanda [1] | Restaurant QR/browser ordering and hospitality operations | Compare authorized table sessions, menu controls and support experience in actual demos |
| MENUZA AI [2] | AI waiter, QR ordering, real-time order management, WhatsApp alerts | Avoid claiming AI uniqueness; test deterministic context and quality of menu grounding |
| Urbanite [3] | Kigali QR table/counter ordering, menu and service desk tools | Compare low-friction setup, staff handoff and onboarding cost |
| Paper / WhatsApp / spreadsheet | Familiar workflow; inexpensive to start | Measure time saved without forcing customers to learn a new app |
| External POS / delivery | Established transactions or demand channel | Integrate where justified; do not replace fiscal or payment systems prematurely |

This is a desk-research snapshot of vendor claims, not a hands-on feature audit, pricing comparison or market-share estimate. Do not claim a competitor lacks a capability without verification. In interviews, ask what current systems cost, how orders are transferred, what happens offline and what would justify switching.

# 03 Business model canvas

| Block | DineHere hypothesis |
|---|---|
| Value proposition | Low-friction QR ordering with verified context, staff coordination and measurable retention |
| Customer relationships | Guided onboarding, self-service help, assigned pilot champion, support escalation |
| Channels | Direct restaurant visits, referrals, hospitality associations, demo site, partner integrations |
| Revenue | Recurring per-branch subscriptions, paid onboarding where justified, metered optional AI/messaging; no sale of customer data |
| Key activities | Build secure platform, onboard venues, support, measure retention, maintain integrations |
| Key resources | Engineering, menu ingestion, brand assets, hosting, support capability, contracts |
| Partners | Licensed payment provider, messaging providers, local print suppliers, restaurant associations; no partnership presumed |
| Costs | Cloud, development, support, acquisition, provider fees, devices/print, compliance and tax |

Pricing proposal for validation: Core RWF 25,000/branch/month, Growth 50,000, Pro 90,000. Core covers published menu, QR, staff orders and basic reporting. Growth adds consent CRM, loyalty and advanced operations; Pro adds multi-branch oversight and expanded automation. Feature limits and AI/messaging allowances must be costed. Never charge unexpectedly or block access to required historical financial records. Offer a limited pilot; verify willingness to pay before publishing prices.

# 04 Go-to-market and activation
**Workflow:** Recruit venue → Configure menu → Train staff → Pilot service → Review evidence → Paid conversion
| Stage | Activity | Proof / target (proposal) |
|---|---|---|
| Discovery | Interview 15–20 venue owners/managers and observe service | Identify repeated pain and existing workflow constraints |
| Design partner | Select 3–5 venues with written expectations | Named owner, branch, training plan, feedback cadence |
| Activation | Import menu, verify pricing/allergens, configure tables, test QR, dry-run | First real order and trained staff |
| Pilot | Compare baseline and trial shifts; track incident and order times | At least two weeks of usable operational evidence |
| Conversion | Review support costs, willingness to pay, paid feature needs | Written paid agreement; no coerced upgrade |
| Expansion | Add branch, referral and automation after retention signals | Sustainable unit economics and support capacity |

Sales conversation: show actual table QR to kitchen workflow, explain why QR alone does not prove presence, demonstrate a guest order without sign-up, and show the real operational dashboard. Offer a clear onboarding checklist and price quote. Do not sell unimplemented AI or payment integrations as live.

# 05 Measurement and experiments
| Metric | Definition / evidence |
|---|---|
| Qualified lead | Venue meeting agreed segment and decision-maker criteria |
| Activation | Branch with published menu, tested table/entry and successful completed order |
| Scan conversion | Eligible QR sessions with submitted order / eligible sessions, deduplicated |
| Repeat visit | Identified eligible customers with ≥2 completed visits in cohort period; report coverage bias |
| Paid retention | Retained paid branches / opening paid branches; exclude new additions |
| Net revenue retention | Opening-cohort recurring revenue after expansion/contraction/churn / opening cohort revenue |
| Support load | Staff support hours per active branch per month |
| Value test | Compare order-entry time, correction rate and satisfaction before/after on matched shifts |

Suggested experiment: compare staff-recorded baseline with digital-assisted shifts at same venue, same daypart, similar demand. Capture operational issues and guest feedback with permission. Predefine outcome and observation window. Avoid causality claims without adequate controls. Do not treat scans, downloads or campaign sends as revenue. Set success thresholds with design partners; DH-13 provides an illustrative financial sensitivity model.

# 06 Risks, strategic choices and approvals
| Risk | Response / decision |
|---|---|
| Existing products have similar features | Compete on measured experience and support, not unsupported exclusivity |
| Staff bypasses system | Train, simplify queue, incorporate feedback, retain manual fallback |
| Low willingness to pay | Offer limited scope, validate value, avoid premature hardware expense |
| High AI/SMS cost | Meter usage, cap per plan, offer deterministic flows without AI |
| Connectivity or hosting constraints | Pilot under real networks; lawful residency is a deployment gate |
| Customer acquisition too costly | Focus on local branch clusters, partner referrals and repeatable onboarding |
| Payment/fiscal obligations | Licensed providers and RRA-reviewed invoicing approach before payment rollout |

Decisions required: first target segment, commercial entity, pilot budget, onboarding offer, pricing/entitlements, contracts, provider costs and expansion geography. Review monthly with evidence; freeze promises to customers until implementation is tested. DineHere name and intended domain are selected; ownership/trademark checks are pending.

Sources (accessed 4 Dec 2026): [1] https://mezarwanda.com/restaurants-in-rwanda/ ; [2] https://www.menuzaai.com/ ; [3] https://www.urbanite.rw/ . Vendor websites describe their own offerings; market share and revenues have not been verified. See DH-14 for compliance sources.

---
DineHere | Better dining starts here. | Controlled draft
