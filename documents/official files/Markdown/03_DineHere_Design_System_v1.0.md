# DineHere — Master UI/UX Design System

**DH-03 | v1.0 | 4 December 2026 | Draft for review; approved brand decisions preserved**

**Better dining starts here.** · dinehere.rw

Responsible function: Design & frontend (proposed).

## Introduction

Defines a consistent, accessible product interface. Approved colors and typography are binding project decisions. Component rules, breakpoints, motion, layout and iconography are implementation proposals awaiting design review.

## Document map

- 01 Design principles and tokens
- 02 Component specifications
- 03 Screen architecture and responsive behavior
- 04 Ordering, forms and error states
- 05 Iconography (proposed) and accessibility
- 06 Design implementation and governance

# 01 Design principles and tokens
Design for a diner using one hand on a slow connection and for a busy restaurant operator managing multiple tasks. Keep order mode, restaurant, branch and table visible. Ask only missing required information, offer guest browsing, show prices before confirmation and make changes reversible until commitment. Use white space and hierarchy, not decorative cards everywhere.

| Token group | Proposed values |
|---|---|
| Palette | --primary #F4511E; --ink #181818; --surface #FFFFFF |
| Spacing | 4, 8, 12, 16, 20, 24, 32, 40, 48, 64 px |
| Radius | 6 compact; 8 controls; 12 cards; 16 large dialogs |
| Layout | 4-col mobile, 8 tablet, 12 desktop; gutters 16/24/32 px |
| Breakpoints | 360–639 small; 640–1023 medium; ≥1024 desktop; adapt down to 320 |
| Text | Approved DH-02 type scale; body 16px, labels 14px, caption 12px |
| Elevation | Thin borders, minimal shadow for floating surfaces; no gradients |
| Focus | 2px visible outline plus offset; use charcoal/orange/white combination that contrasts |
| Motion | 120–200ms state change, 200–300ms overlay; honor reduced motion |

| Application | White | Charcoal | Orange |
|---|---:|---:|---:|
| Landing page | 60% | 30% | 10% |
| Customer digital menu | 75% | 10% | 15% |
| Customer ordering | 70% | 15% | 15% |
| Restaurant dashboard | 80% | 15% | 5% |
| Administration dashboard | 80% | 15% | 5% |
| Kitchen display | 20% | 70% | 10% |
| Dark mode | 15% | 75% | 10% |
| QR table stands | 60% | 20% | 20% |
| Marketing materials | 30% | 10% | 60% |
| Email communications | 80% | 10% | 10% |

# 02 Component specifications

| Component | Visual and behavior contract |
|---|---|
| Primary button | Orange with charcoal label; min height 44px mobile; one main action per view; spinner with accessible text; disable repeated submit |
| Secondary / tertiary | Charcoal outline or text, visible focus; no low-contrast orange small text |
| Icon button | 20px icon, 44px target; accessible name and tooltip when appropriate |
| Input | Label above, 44px touch height, hint/error below, correct keyboard/inputmode; do not rely on placeholder |
| Select / combobox | Search for long lists; keyboard operation, clear selection, no irreversible default |
| Checkbox / radio | Native semantics; labels clickable, consent unchecked; visible selected marker |
| Card | 12px radius, restrained border; product name, price, variant, availability; whole card not nested conflicting controls |
| Tabs / chips | Text + active underline or indicator; horizontal scroll where needed; no color-only selection |
| Modal / sheet | Focus trap, escape/close, focus restoration; confirm destructive action; mobile sheet for short edits |
| Toast / alert | Announce via live region; persistent inline error for blockers; no toast as sole proof of payment |
| Data table | Sticky headings when useful; sort and filter, pagination, selection count; bulk destructive operations preview and confirm |
| Skeleton / empty | Placeholder only during load; meaningful empty state and next action; no fake metrics |

# 03 Screen architecture and responsive behavior
**Workflow:** Public entry → Menu / item → Cart → Checkout → Order status
| Surface | Navigation / major screens | Required exceptional states |
|---|---|---|
| Public | Home, restaurant profile, branch selection, search, menu, product, cart, checkout, tracking, consent/account | Invalid QR, closed restaurant, disabled mode, sold out, price conflict, offline |
| Business | Overview, orders, menu editor, tables/QR, customers, loyalty, campaigns, analytics, staff, settings | No branch, insufficient permission, empty reporting period, unsaved changes |
| Staff | Branch switch, orders queue, session/table, service requests, cashier | Shift ended, revoked access, conflict, disconnected |
| Kitchen | New / preparing / ready queue, station filter, order detail | Stale data, duplicate event, rejected transition, reconnect |
| Platform | Tenants, support requests, billing status, audit, incidents, feature flags | Masked data, approval required, escalated incident |

Mobile menu: compact restaurant header, resolved context strip, search, horizontal category chips, photo and name/price, sticky cart summary; do not require location or sign-in just to browse. Checkout presents essential fields by mode. For a known table, show table number and authorization state; if not authorized provide one join action. A generic website entry may ask for mode once. Delivery address needs explicit confirmation before quote. Keep editable cart on conflicts and explain changes.

Desktop: left rail 224–256px expanded and 64px collapsed; content max width as needed; mobile navigation becomes drawer or bottom tabs. Kitchen queue should use full-screen high-contrast cards, large 24–32px table/order identifiers and 56px touch targets. At 200% zoom prevent horizontal scroll except intentional wide tables.

# 04 Ordering, forms and error states
| State | UX requirement | Verification |
|---|---|---|
| Context known | Table 12 · Dine-in displayed; no repeated questions | Valid QR resolves without form |
| Context conflict | Show proposed switch and incompatible items/fees; require acknowledgement | Mode switch does not silently submit |
| Guest | Menu and eligible checkout work without registration | Guest browser session e2e |
| Price changed | Display old/new total, refresh quote, ask confirmation | Server cannot accept stale total |
| Address unavailable | Manual pin/address/landmark fallback | Denied GPS succeeds with valid manual address |
| Request pending | Disable duplicate action; show pending state | Repeated click yields same idempotency result |
| Network lost | Preserve safe cart, show offline; retry only idempotent calls | Reload/connection loss test |
| Kitchen stale | Show last updated time, reconnect and refresh | No false live indicator |
| Payment uncertain | Poll authorized payment status; avoid new attempt until reconciled | Provider timeout sandbox |

Use errors near fields and summary on long forms. Do not use color as sole signal. No hidden required fields. Warn before navigation away from unsaved menu edits. For bulk actions distinguish visible page from entire filtered selection, preview count and scope. Receipt view must distinguish DineHere order summary from a statutory fiscal invoice.

# 05 Iconography (proposed) and accessibility
| Semantic use | Icon | Default size |
|---|---|---|
| Dine-in / takeaway / delivery | Utensils / ShoppingBag / Bike | 24–40 |
| Scan / table / context | ScanLine / Armchair / custom | 20–32 |
| Menu / order / kitchen | BookOpen / ClipboardList / ChefHat | 20 |
| Cart / pay / loyalty | ShoppingCart / Wallet / Gift | 20–24 |
| Staff / customer / analytics | Contact / Users / ChartNoAxesCombined | 20 |
| Pending / preparing / ready | Clock / CookingPot / BellRing | 20–24 |
| Completed / cancelled / refunded | CircleCheck / CircleX / RotateCcw | 20–24 |
| Add / edit / delete / filter | Plus / Pencil / Trash2 / ListFilter | 16–20 |

Use Lucide React SVG with 24 grid, rounded strokes and standard 2 units. Tokens xs 12, sm 16, md 20, lg 24, xl 32, 2xl 40, 3xl 48. A meaningful standalone icon needs an accessible label; decorative icons aria-hidden. Target WCAG 2.2 AA, 44px touch targets (56 kitchen), keyboard focus, semantic headings, form error associations, screen reader announcements, non-color status indicators, no auto-playing motion. Test with representative low-cost phones, keyboard, screen reader and 200% zoom. Include English, Kinyarwanda and French text expansion.

# 06 Design implementation and governance
```css
:root {
  --brand-primary: #F4511E;
  --brand-ink: #181818;
  --brand-surface: #FFFFFF;
  --font-heading: 'Plus Jakarta Sans', sans-serif;
  --font-body: 'Inter', sans-serif;
  --text-body: 1rem;
  --text-small: .875rem;
  --radius-control: 8px;
  --space-unit: 4px;
  --border: rgb(24 24 24 / 12%);
}
```
Build semantic primitives (Button, Field, Dialog, DataTable, StatusLabel, ContextStrip, Money, Icon) before feature-specific variants. Theme through CSS tokens; do not hardcode repeated pixel values. Maintain component gallery with all variants, states, accessibility tests and mobile snapshots. Each screen design should have happy path, loading, empty, error, offline, permission denied and destructive confirmation states where relevant. Validate with restaurant users before release. Iconography and visual component proposals require approval; this document is not a tested component library.

Reference: W3C WCAG 2.2 https://www.w3.org/TR/WCAG22/ ; Lucide accessibility https://lucide.dev/how-to/accessibility ; approved DineHere palette and typography (DH-02).

---
DineHere | Better dining starts here. | Controlled draft
