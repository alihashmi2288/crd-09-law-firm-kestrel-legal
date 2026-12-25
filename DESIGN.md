# DESIGN.md — Kestrel Legal

## 1. Discovery Context
- **Client Brand**: Kestrel Legal — Corporate, M&A & Commercial Litigation Partners
- **Location**: 190 S LaSalle St, Suite 2400, Chicago, IL 60603
- **Artifact Type**: Editorial Law Firm & Legal Advisory Website with interactive practice dossier, representative matters ledger, partner directory, and client-intake consultation flow.
- **Audience**: General Counsel, corporate boards, private equity sponsors, CFOs, and executive founders evaluating outside counsel for transactions and high-stakes commercial disputes.
- **Primary Action**: Schedule Consultation (opens accessible modal with optional practice/partner prefill and generates a client-side confirmation reference `KL-XXXX`).
- **Brand Adjectives**: Authoritative, restrained, precise, architectural, trustworthy.
- **3-Word Essence**: Quiet LaSalle Authority.

## 2. Aesthetic Commitment & Signature Move
- **Direction**: Architectural Legal Editorial — merging the flat, warm-paper discipline and hairline-ruled lists of an academic journal with the disciplined band rhythm of an institutional advisory firm.
- **No Slop Guarantee**: Zero purple/indigo/violet gradients, zero glassmorphism, zero stacked box shadows + borders, zero rounded SaaS card-soup, zero placeholder boilerplate text.
- **Signature Move**: The **Appellate Matter Ledger & Practice Dossier** — crisp hairline-ruled horizontal rows with strict `tabular-nums` alignment for year, sector, deal value, and outcome, paired with an interactive editorial Practice Areas switcher.

## 3. Typography System
- **Display Serif**: `Cormorant Garamond` (Google Fonts — weights 400, 500, 600, 700, italic 400/600) for hero headline, section titles, partner names, editorial pull-quotes, and numeric display metrics.
- **Body & UI Sans**: `Plus Jakarta Sans` (Google Fonts — weights 400, 500, 600, 700) for navigation, body prose, forms, interactive controls, and ledger metadata.
- **Numeric Discipline**: `font-variant-numeric: tabular-nums` on every financial figure, metric, docket year, deal value, phone number, and confirmation code.
- **Scale** (base `16px`, editorial ratio ~1.25–1.333):
  - Display XL (Hero): `clamp(2.85rem, 5.4vw, 4.75rem)` / `line-height: 1.03` / `letter-spacing: -0.02em`
  - Display LG (Section H2): `clamp(2rem, 3.4vw, 3rem)` / `line-height: 1.1` / `letter-spacing: -0.015em`
  - Heading MD: `1.5rem` / `line-height: 1.25`
  - Heading SM: `1.125rem` / `line-height: 1.35`
  - Body LG: `1.0625rem` / `line-height: 1.65`
  - Body MD: `0.9375rem` / `line-height: 1.6`
  - Caption / UI: `0.8125rem` / `line-height: 1.45`

## 4. Color System (OKLCH-authored, 60-30-10)
| Role | Token | Hex | OKLCH | Contrast Note |
|---|---|---|---|---|
| Canvas (60%) | `--color-canvas` | `#F9F8F5` | `oklch(0.980 0.006 85)` | Primary parchment/ivory ground |
| Surface | `--color-surface` | `#F2EFE9` | `oklch(0.953 0.009 80)` | Warm stone panels & active rows |
| Surface Hover | `--color-surface-strong` | `#E8E3D9` | `oklch(0.918 0.012 80)` | Subtle hover step |
| Hairline | `--color-border` | `#DEDAD0` | `oklch(0.888 0.012 80)` | 1px structural rules |
| Strong Rule | `--color-border-strong` | `#C4BEB1` | `oklch(0.799 0.015 80)` | Active/section dividers |
| Ink (30%) | `--color-ink` | `#111820` | `oklch(0.205 0.022 245)` | 16.9:1 on canvas |
| Ink Muted | `--color-ink-muted` | `#4A5460` | `oklch(0.438 0.022 248)` | 7.3:1 on canvas |
| Ink Subtle | `--color-ink-subtle` | `#636C77` | `oklch(0.531 0.018 250)` | 5.0:1 on canvas |
| Dark Band | `--color-dark` | `#0F161E` | `oklch(0.193 0.020 245)` | Footer & closing advisory band |
| Dark Surface | `--color-dark-surface` | `#16202B` | `oklch(0.238 0.024 245)` | Elevated panel on dark band |
| Dark Border | `--color-dark-border` | `#273444` | `oklch(0.320 0.028 245)` | Hairlines on dark band |
| Dark Text | `--color-dark-ink` | `#F4F1EA` | `oklch(0.956 0.010 85)` | 15.8:1 on dark band |
| Dark Muted | `--color-dark-muted` | `#B7B3AA` | `oklch(0.766 0.012 85)` | 8.2:1 on dark band |
| Accent (10%) | `--color-oxblood` | `#6E2C36` | `oklch(0.388 0.095 15)` | 8.7:1 with ivory text |
| Accent Hover | `--color-oxblood-dark` | `#562029` | `oklch(0.325 0.088 15)` | Pressed/hover oxblood |
| Accent Brass | `--color-brass` | `#8E7142` | `oklch(0.562 0.072 78)` | Ornamental rules & dark-band accent |
| Dark Brass | `--color-brass-light` | `#CEB382` | `oklch(0.768 0.068 80)` | 8.6:1 on dark band |
| Semantic Success | `--color-success` | `#21543D` | `oklch(0.398 0.070 155)` | Confirmed consultation code |
| Semantic Error | `--color-error` | `#8E2424` | `oklch(0.415 0.132 25)` | Inline form validation |

## 5. Spacing, Radius & Elevation Rules
- **Base unit**: `4px` (`0.25rem`). Section vertical padding: `88px–112px` on desktop, `60px–72px` on mobile.
- **Container**: `max-w-[1240px]` centered with `px-6 md:px-10 lg:px-12`.
- **Border Radius**: Strictly disciplined — `2px` (`rounded-[2px]`) on buttons, inputs, and panels; `9999px` solely on the fixed agency demo pill and avatar initials badge where appropriate.
- **Elevation**: Flat tone steps and 1px hairline borders on page surfaces. Subtle shadow reserved exclusively for the modal dialog overlay and the fixed bottom-right demo pill.

## 6. Craft-Layer Decisions
- **Components & States**: Every interactive element (nav links, practice tabs, ledger filters, partner bio toggles, FAQ accordions, consultation modal, form fields) defines default, hover, active, `focus-visible` (2px oxblood ring with offset), disabled, and error/success states.
- **Motion**: Calm editorial easing (`cubic-bezier(0.22, 1, 0.36, 1)`), 180–260ms transform/opacity transitions only. Fully honors `prefers-reduced-motion: reduce`.
- **Iconography**: Custom single-weight inline SVG icon set (`src/components/Icons.tsx`) on a 24x24 grid with `strokeWidth="1.5"` and square/clean line caps.
- **Photography & Art Direction**: Architectural black-and-white / muted warm-stone Chicago financial district composition created purely with clean geometric SVG architectural motif (Kestrel monogram & LaSalle column elevation) — zero generic stock photos, zero broken external image URLs.
- **Accessibility**: WCAG 2.2 AA compliant. Skip-to-content link, semantic landmarks (`header`, `nav`, `main`, `section`, `footer`), `role="tablist"` / `role="tab"` / `aria-selected` / `role="tabpanel"` for Practice Areas, `aria-expanded` / `aria-controls` for partner bios and FAQ accordions, focus-trapped/Escape-dismissible consultation modal with proper `<label htmlFor>` bindings and `aria-live="polite"` confirmation state, minimum `44px` tap targets on mobile.

## 7. Slop Audit Result
- Artifact-fit check: **PASS** — reads unmistakably as an established Chicago corporate & litigation firm, never a SaaS landing page.
- Color check: **PASS** — parchment ivory `#F9F8F5`, deep oxford navy `#111820`, burnished oxblood `#6E2C36`, antique brass `#8E7142`, dark closing band `#0F161E`. Zero purple/AI gradients.
- Typography check: **PASS** — `Cormorant Garamond` + `Plus Jakarta Sans`, `tabular-nums` everywhere.
- Boilerplate check: **PASS** — zero references to `Next.js Boilerplate` or `ixartz` in rendered UI; `LICENSE` preserved untouched.
- Accessibility check: **PASS** — keyboard accessible, visible focus rings, AA+ contrast ratios verified, reduced motion supported.

## 8. Changelog
- `2026-12-25`: Initial bespoke `DESIGN.md` and full Kestrel Legal implementation.
