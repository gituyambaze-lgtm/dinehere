# DineHere — Financial Plan, Pricing & Unit Economics

**DH-13 | v1.0 | 4 December 2026 | Draft specification; proposed**

**Better dining starts here.** · dinehere.rw

Responsible function: Finance & commercial (proposed).

## Introduction

Adds an illustrative financial model to evaluate commercial viability. All figures are planning assumptions in Rwandan francs, not actual revenue, current provider quotes, funding commitments or validated willingness to pay. This document is intended for scenario review.

## Document map

- 01 Revenue model and pricing assumptions
- 02 Cost model and assumptions
- 03 Scenario sensitivity
- 04 Illustrative six-month cash planning
- 05 Unit economics and sensitivity measures
- 06 Financial governance and validation

# 01 Revenue model and pricing assumptions
| Plan | Proposed monthly fee / branch | Scope hypothesis |
|---|---:|---|
| Core | 25,000 RWF | QR menu, table and ordering, staff queue, basic reporting |
| Growth | 50,000 RWF | Core + CRM, consent, rewards and richer reporting |
| Pro | 90,000 RWF | Growth + advanced automation and multi-branch controls |

Subscription model is preferred for testing predictable merchant cost. Consider one-off setup/print fees only if onboarding effort is significant. AI, SMS and WhatsApp usage must be metered and priced transparently; do not assume unlimited usage. Payment fees paid to provider or disclosed separately, not automatically DineHere revenue. Food order gross merchandise value belongs to restaurants; only contractual fees count as platform revenue. Tax treatment, billing entity and invoicing must be confirmed. Exclude tax, financing, depreciation, capex and founder opportunity cost from this simplified operating model unless explicitly listed.

# 02 Cost model and assumptions
| Cost driver | Illustrative monthly assumption | Method / sensitivity |
|---|---:|---|
| Hosting / database / monitoring fixed | 180,000 | Replace with lawful-region provider quote |
| Engineering and maintenance | 650,000 | Planning labor allowance, not salaries committed |
| Support and operations fixed | 250,000 | Coverage during pilot, no 24/7 promise |
| Sales/admin/compliance fixed | 120,000 | Outreach, admin and basic review allowance |
| Fixed monthly total | 1,200,000 | Sum above |
| Per-active-branch variable | 12,000 | Hosting usage 3k, messaging/AI 4k, incremental support 5k |
| Acquisition + onboarding one-time | 45,000 | Travel/demo/training/printing hypothesis per branch |

Assume weighted average revenue per branch (ARPB) 45,000 RWF/month for base case, consistent with an illustrative 44% Core / 45% Growth / 11% Pro mix (43,400 RWF before other metered charges; 45,000 rounded planning assumption). Actual mix, usage and churn must be measured. Contribution = ARPB − variable cost = 33,000 RWF per branch per month; contribution margin 73.3%. Break-even branch count = ceiling(1,200,000 / 33,000) = 37 active paid branches, before acquisition costs and other excluded items.

# 03 Scenario sensitivity

| Monthly scenario | Conservative | Base | Upside |
|---|---:|---:|---:|
| Paid branches | 20 | 50 | 100 |
| ARPB (RWF) | 35,000 | 45,000 | 55,000 |
| Revenue | 700,000 | 2,250,000 | 5,500,000 |
| Variable cost / branch | 15,000 | 12,000 | 11,000 |
| Total variable cost | 300,000 | 600,000 | 1,100,000 |
| Fixed cost | 1,200,000 | 1,200,000 | 1,600,000 |
| Operating contribution after fixed costs | -800,000 | 450,000 | 2,800,000 |
| Break-even branches | 60 | 37 | 37 |

Scenario values exclude taxes, one-time acquisition, capital investment, working capital and financing. The upside fixed-cost step reflects hypothetical added support capacity. Do not interpret scenarios as forecasts. Monthly gross contribution is revenue less variable service cost; profit would require complete accounting.

# 04 Illustrative six-month cash planning
Assume active paid branch counts 0, 5, 12, 20, 32, 45; no churn for simplicity, so new branches are 0, 5, 7, 8, 12, 13. ARPB 45,000, variable 12,000/active branch, fixed 1.2m/month, one-time acquisition 45,000/new branch. Collections assumed in month with no arrears. Opening cash assumption 8m RWF, purely illustrative.

| Month | Active | Revenue | Total operating + acquisition cost | Net cash flow | Closing cash |
|---|---:|---:|---:|---:|---:|
| M1 | 0 | 0 | 1,200,000 | -1,200,000 | 6,800,000 |
| M2 | 5 | 225,000 | 1,485,000 | -1,260,000 | 5,540,000 |
| M3 | 12 | 540,000 | 1,659,000 | -1,119,000 | 4,421,000 |
| M4 | 20 | 900,000 | 1,800,000 | -900,000 | 3,521,000 |
| M5 | 32 | 1,440,000 | 2,124,000 | -684,000 | 2,837,000 |
| M6 | 45 | 2,025,000 | 2,325,000 | -300,000 | 2,537,000 |


Cumulative illustrative burn = 5,463,000 RWF. At M6 recurring contribution after fixed cost would be 285,000 before acquisition, but acquisition expense keeps cash flow negative. Actual runway depends on collections, starting cash, churn, tax, device expense, salary and supplier terms. Do not treat the 8m starting cash as existing funds.

# 05 Unit economics and sensitivity measures
| Metric | Formula / illustrative value |
|---|---|
| CAC | Attributable sales + onboarding expense / new paid branches; assumption 45,000 |
| CAC payback | CAC / monthly contribution = 45,000 / 33,000 ≈ 1.36 months, excluding fixed cost |
| Monthly churn | Lost paid branches / opening paid branches; unknown until tracked |
| LTV approximation | Monthly contribution / monthly churn; at assumed 5% churn, 660,000 (not forecast) |
| LTV:CAC | Approx. 14.7 under assumed inputs; unstable at low sample size and excludes fixed overhead |
| MRR | Sum of active recurring contracted fees, excluding setup and GMV |
| Gross margin | (Revenue − direct service costs) / revenue; variable-cost scope must be documented |

Stress cases: ARPB falls 20% to 36,000 with same cost → contribution 24,000 and 50 branches to recurring break-even; variable cost rises to 20,000 at base price → contribution 25,000 and 48 branches. Add real churn, collection delay, taxes and payment provider quotes to a full workbook before funding decision. Avoid treating early high LTV:CAC ratio as proof of success.

# 06 Financial governance and validation
Maintain actual vs budget monthly, branch-level subscription ledger, invoice/settlement reconciliation, provider usage caps, expense approvals and bank records. Obtain local accountant advice on VAT/EIS/EBM and entity structure. Record which party bears payment/delivery fees and refund costs. Do not hold merchant funds without required authority. Pilot pricing experiments: interview willingness to pay, test three transparent quotes, record signed agreements, compare support and activation costs, revise model with observed data. Establish minimum cash buffer and funding decision with owner; no commitment to spend or raise capital in this draft. See DH-04 market plan and DH-14 legal checks.

---
DineHere | Better dining starts here. | Controlled draft
