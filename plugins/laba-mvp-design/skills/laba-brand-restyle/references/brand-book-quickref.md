---
title: "LABA Brand Book — quickref"
brand-book-version: "1.7"
synced: 2026-12-21
source-of-truth: "$LABA_BRAND_BOOK_DIR/LABA Brand Book.html"
---

# LABA Brand Book quickref

Distilled from `LABA Brand Book.html` v1.7. This file is the source-of-truth that the three plugin skills read at runtime — no setup required. For borderline cases not covered here, optionally open the canonical book at `$LABA_BRAND_BOOK_DIR/LABA Brand Book.html` (the env var is set by the user after extracting `brand-book-v1.0.zip`; see plugin README).

This file is reference, not prose. Tables and lists. The "why" lives in the book.

---

## 1 · Color tokens

### Core brand
| Token | Hex | Use |
|---|---|---|
| `--ink` | `#191919` | Primary text, primary CTA fill, focal chart segment |
| `--bg` | `#F2F2F2` | Page background — never card |
| `--surface` | `#EFEFEF` | Secondary surfaces, muted fills |

### Neutral scale (white → ink)
| Token | Hex |
|---|---|
| `--neutral-50` | `#FAFAFA` |
| `--neutral-100` | `#F2F2F2` |
| `--neutral-200` | `#EFEFEF` |
| `--neutral-300` | `#E5E5E5` |
| `--neutral-400` | `#C9C9C9` |
| `--neutral-500` | `#8E8E8E` |
| `--neutral-600` | `#5A5A5A` |
| `--neutral-700` | `#3A3A3A` |
| `--neutral-800` | `#2A2A2A` |
| `--neutral-900` | `#191919` |

**Neutral scale is for borders, fills, ghost bars, disabled fills and chart axis ticks — not for text.** Text colour is `--ink`; the only other text tones are `--neutral-700` on the 11px eyebrow and `--surface-placeholder` for hint text (see §2 Text colour). `--surface-mute` resolves to `var(--ink)` on the function surface since v1.5 (the brand surface keeps its warm mute `#6F6B62`, permitted only on the 18–20px lede — large text).

### Semantic + soft pairs
| Token | Hex | Soft | Hex |
|---|---|---|---|
| `--success` | `#4D8B5C` | `--success-soft` | `#E4EFE7` |
| `--warning` | `#D89E36` | `--warning-soft` | `#F5EAD2` |
| `--error` | `#D2453F` | `--error-soft` | `#F4DAD8` |
| `--info` | `#5A7BAD` | `--info-soft` | `#DCE3EE` |

### Accent (default + tenant cascade)
| Attribute on app shell | `--accent` | `--shadow-focus` |
|---|---|---|
| (no attribute) — **lime, default** | `#C1FC02` | `0 0 0 3px rgba(193, 252, 2, 0.45)` |
| `[data-tenant-accent="blue"]` | `#9DD3F1` | `0 0 0 3px rgba(157, 211, 241, 0.45)` |
| `[data-tenant-accent="violet"]` (v1.7, Partner Search) | `#BAA6F2` | `0 0 0 3px rgba(186, 166, 242, 0.45)` |
| `[data-tenant-accent="coral"]` | `#FD6701` | `0 0 0 3px rgba(253, 103, 1, 0.45)` |
| `[data-tenant-accent="amber"]` | `#FDC101` | `0 0 0 3px rgba(253, 193, 1, 0.45)` |

`--accent-foreground` is always `#191919` across every approved accent.

---

## 2 · Typography tokens

**Families:**
- Sans (everything): **Urbanist**, weights 400 / 500 / 600 / 700 / 800.
- Mono (code, axis labels): **JetBrains Mono**, weights 400 / 500.

No second display font. No serif body, no script, no decorative face.

**Type scale:**
| Token | Size | Line-height | Letter-spacing |
|---|---|---|---|
| `--text-xs` | 12 | 16 | 0.01em |
| `--text-sm` | 14 | 20 | — |
| `--text-base` | 16 | 24 | — |
| `--text-lg` | 18 | 28 | — |
| `--text-xl` | 20 | 28 | — |
| `--text-2xl` | 26 | 34 | -0.005em |
| `--text-3xl` | 32 | 40 | -0.01em |
| `--text-4xl` | 40 | 48 | -0.015em |
| `--text-5xl` | 48 | 56 | -0.02em |
| `--text-6xl` | 60 | 64 | -0.025em |

Body `font-feature-settings: "rlig" 1, "calt" 1, "ss01" 1`.

**Text colour (v1.5 — §2 Text colour):**
- **Text is ink.** Hierarchy is built from type-scale steps and weight — never from lightening the colour.
- Every text node — headings, body, subtitles / ledes, dashboard-card subtitles, list secondary lines, counts, pipeline stage labels (including under empty stages), dialog descriptions, inactive tab triggers — is `--ink` (`text-ink`).
- **Hint text — the one exception (v1.7).** Text standing in for content that is not there yet uses `--surface-placeholder` `#6B6B6B` (dark `#8C8C8C`; 5.3:1 on white, 4.8:1 on `--bg` — AA). Exactly two places: input / textarea placeholders (§8.2) and the EmptyState title + message (§9.2). Products alias it (Scoutius: `--placeholder` → `text-placeholder`, `placeholder:text-placeholder`). Everything else stays ink — an "Add email" CTA, a "No name" fallback, errors, secondary lines, counts. Hint text elsewhere → **[Brand-rule]** (audit F11).
- Floor for any text colour: `--neutral-700` `#3A3A3A` (11.4:1) — **only** on the mono 11px uppercase eyebrow (§11.2).
- `--neutral-500` `#8E8E8E` as text = 3.28:1 on white, 2.93:1 on `--bg` → fails WCAG AA → **[Critical]**. `--neutral-600` `#5A5A5A` (6.9:1) as text → passes AA but reads faded, not calm → **[Brand-rule]**.
- Not text, therefore exempt: chart axis ticks (§10.3, mono 10–11px, `--neutral-500`); the "—" zero glyph in an empty pipeline cell (`--neutral-400`); a whole disabled control at `opacity-50`.
- shadcn alias: `--muted-foreground` MUST resolve to `var(--ink)` (or `var(--neutral-700)` at most). If it resolves to a grey, that is the systemic root cause of every `text-muted-foreground` violation — fix the token once, not the call sites.

**Control tiers (v1.6 — §8.0):** every interactive control is in exactly one tier, and anything that opens from it (menu, select list, combobox list, popover of options) inherits that tier — a popup is never louder than its trigger.

| Tier | Control | Label | Popup rows | Popup group label | Use for |
|---|---|---|---|---|---|
| Compact | 32px, icon 16 | 14px (`text-sm`), weight 500 | 32px, 14px, weight 400 | 12px (`text-xs`), 600 | toolbars, filter bars, segmented switches / pill-rail tabs, sort & filter triggers, status menus, card-header actions, bulk-action bars, chips, their icon buttons |
| Regular | 36px, icon 16 | 16px (`text-base`), weight 500 | 36px, 16px, weight 400 | 12px, 600 | the one page action per screen (end of its bar), form controls & actions, dialog / sheet actions, **every text input** |
| Hero | 44px, icon 18 | 16px, weight 600 | — | — | one hero CTA per surface (product home hero, login, signup) |

- One tier per bar; the page action (regular) is the only exception and sits at the end.
- No bold control labels — the active segment / tab / pill reads by fill (§8.4). Counts in a control: label size, tabular figures.
- Content outranks controls: a card title (18px) > its compact header actions; a page H1 > the page action.
- Inputs are always regular (16px text avoids mobile-Safari zoom on focus), also inside compact toolbars.
- Control labels and popup rows are not body text — the "body 16px" rule does not apply to them; their size is the tier's.
- Button sizes: `xs` 24/12 (table rows only) · `sm` 32/14 = compact (v1.6, was 28) · `default` 36/16 = regular · `lg` 44/16 = hero. §9.3 filter pill: 32px, 14px/500 (was 13px, off-scale).

---

## 3 · Spacing

Base unit: **4px**. All spacing MUST come from this scale:
`0 · 4 · 8 · 12 · 16 · 24 · 32 · 48 · 64`

Tokens: `--space-0` through `--space-16`. No arbitrary values (`13px`, `21px`, etc.).

---

## 4 · Radii

| Token | Value | Use |
|---|---|---|
| `--radius-sm` | 8 | Inputs, tight chips, small inline buttons |
| `--radius-md` | 12 | Tooltips, popovers, dropdowns |
| `--radius-lg` | 16 | **Brand default** — cards, sections, dialogs |
| `--radius-xl` | 20 | Hero cards |
| `--radius-2xl` | 24 | Dashboard cards |
| `--radius-pill` | 9999 | Pills, segmented controls, primary CTAs |

---

## 5 · Shadows

| Token | Value |
|---|---|
| `--shadow-sm` | `0 1px 2px 0 rgba(25, 25, 25, 0.04)` |
| `--shadow-md` | `0 4px 12px -2px rgba(25, 25, 25, 0.06)` |
| `--shadow-lg` | `0 12px 32px -8px rgba(25, 25, 25, 0.08)` |
| `--shadow-focus` | `0 0 0 3px rgba(193, 252, 2, 0.45)` (default — accent at 45%) |

The focus ring is the **brand signature interaction moment**. Every interactive primitive MUST show `--shadow-focus` on `:focus-visible`.

---

## 6 · Motion

**Durations:**
| Token | Value | Use |
|---|---|---|
| `--duration-micro` | 120ms | Hover, color shift, click ripple |
| `--duration-standard` | 200ms | Dropdown, tooltip, tab switch |
| `--duration-large` | 320ms | Dialog/sheet enter, page reveals |

**Easings:**
| Token | Value | Use |
|---|---|---|
| `--ease-enter` | `cubic-bezier(0.16, 1, 0.3, 1)` | Things appearing |
| `--ease-exit` | `cubic-bezier(0.4, 0, 1, 1)` | Things disappearing |
| `--ease-hover` | `cubic-bezier(0.4, 0, 0.2, 1)` | State changes |

**Motion forbidden on:** chart initial render · hover on dense lists · loading-skeleton pulses · logos / decorative elements.

---

## 7 · Surface model

Two surface modes; switched via `data-surface` attribute at page root (or sub-region).

| Token | function (default) | brand |
|---|---|---|
| `--surface-bg` | `#F2F2F2` | `#F0EEE6` |
| `--surface-card` | `#FFFFFF` | `#FAF9F5` |
| `--surface-rule` | `#E3E3E3` | `#D9D5C8` |
| `--surface-ink` | `#191919` | `#1F1F1E` |
| `--surface-mute` | `var(--ink)` (v1.5) | `#6F6B62` |
| `--surface-placeholder` | `#6B6B6B` (v1.7, hint text only) | — |
| `--surface-max-width` | 1440px | 768px |
| `--surface-section-gap` | 32px | 64px |
| `--font-display` | Urbanist | Source Serif 4 |

**Brand surface for:** login, signup, account creation, marketing pages, terms, settings overview, Brand Book itself.
**Function surface for:** kanban, reports, inbox, candidate profile, vacancy list, settings sub-pages, dense data views.

Components MUST consume `--surface-*` aliases (not raw `--bg` / `--ink`) when they appear on both surfaces.

---

## 8 · Hatch decoration

| Token | Pattern |
|---|---|
| `--bg-hatch` | `repeating-linear-gradient(135deg, #191919 0 1px, transparent 1px 6px)` |
| `--bg-hatch-soft` | `repeating-linear-gradient(135deg, #C9C9C9 0 1px, transparent 1px 6px)` |

Max one bold hatch per screen. Soft may repeat as texture. No other repeating patterns allowed (no dots, no plaid).

---

## 9 · Icon system (§11.5)

**Library: `lucide-react`.** Outline only, 2px stroke, round line caps + joins, `fill="none"`, color `currentColor`.

**Size scale (2px step):** 12 · 14 · 16 · 18 · 20 · 24 px.

**Custom SVG allowed only** for external brand glyphs (LinkedIn "in", Instagram outline, WhatsApp, Telegram). Custom SVGs MUST match lucide style (outline, 2px, round caps, `currentColor`) and live in a single product-level icon module.

---

## 10 · Forbidden-patterns checklist

Audit against these in every layer. Severity in `[brackets]`.

### Foundations layer
- [Critical] **Inline hex** in `*.tsx`, `*.ts`, `*.jsx`, `*.js` (allowed only in `globals.css` and `tailwind.config.ts`).
- [Critical] **Wrong typeface** — anything that isn't Urbanist or JetBrains Mono.
- [Critical] **Italic Urbanist** — `italic`, `font-italic`, `font-style: italic`.
- [Brand-rule] **Magic spacing** — `padding: 13px`, `gap-[21px]`, `mt-[18px]`, inline `style={{ padding: "14px" }}`.
- [Brand-rule] **Off-scale radius** — `rounded-[18px]`, `border-radius: 11px`.
- [Brand-rule] **Inline shadow** — `boxShadow: "0 4px 12px rgba(0,0,0,0.06)"` instead of `shadow-md` / `var(--shadow-md)`.
- [Brand-rule] **Custom transition duration** — `duration-[270ms]`, `transition-[280ms]`.
- [Critical] **Grey text** — any text node lighter than `--neutral-700`: `text-neutral-500` / `-400` / `-300`, `text-gray-*` / `text-zinc-*` / `text-slate-*`, `text-muted-foreground` when `--muted-foreground` resolves to a grey, `color: var(--neutral-500)`, `text-ink/60` / `opacity-*` on text. `text-neutral-600` as text is [Brand-rule]. `text-neutral-700` is allowed on the 11px eyebrow only. Not grey text: `--surface-placeholder` on placeholders and EmptyState copy (§2 Hint text, v1.7).
- [Brand-rule] **Hint text outside its two places** — `text-placeholder` / `var(--surface-placeholder)` on anything but an input / textarea placeholder or the EmptyState title + message (e.g. a list secondary line, an "Add email" CTA, a fallback name). (§2 Hint text, v1.7.)

### Primitives layer
- [Critical] **Missing focus ring** on interactive primitive — no `:focus-visible` with `--shadow-focus`.
- [Brand-rule] **Two button shapes in one product** — pill AND rounded rect.
- [Brand-rule] **Status badges using full-saturation fills** instead of `*-soft` pairs.
- [Polish] **Icon-only button without `aria-label`**.
- [Brand-rule] **Off-tier control** — a control whose height / label size matches no §8.0 tier (e.g. 40px with a 16px label in a toolbar; 28px `sm`), or a toolbar control sized like a page action.
- [Brand-rule] **Popup louder than its trigger** — a compact trigger (32px / 14px) opening 40px / 16px menu, select or popover rows.
- [Polish] **Bold control label** — `font-semibold` / `font-bold` on a compact or regular control label or its active state.

### Patterns layer
- [Critical] **Component-level accent branching** — `if (tenant === "edu") return <BlueButton/>` (should be `data-tenant-accent` cascade).
- [Critical] **Two accent moments on one screen** — 1% rule violation.
- [Brand-rule] **Status uses accent** — semantic communication via `--accent` instead of success/warning/error/info.
- [Brand-rule] **Missing `data-surface`** at root layout when product has both brand + function pages.

### Polish layer (data viz + decorative)
- [Critical] **Mixed icon families** — lucide + Heroicons / FontAwesome / phosphor / Material in the same product.
- [Critical] **Unicode glyph as icon** — `✓`, `✕`, `★`, `→`, `⇄`, `•` inline as UI affordance.
- [Critical] **Filled icons** from any source.
- [Brand-rule] **Vertical chart grid lines**.
- [Brand-rule] **Chart animation on initial render** — Recharts `isAnimationActive` not set to false.
- [Brand-rule] **Y-axis with > 5% headroom above max data**.
- [Brand-rule] **Uneven X-axis tick spacing** — `preserveStartEnd` instead of fixed `interval={N}`.
- [Brand-rule] **Hardcoded chart accent hex** — `fill="#C1FC02"` instead of `fill="var(--accent)"`.
- [Polish] **Off-scale icon size** — 15px, 19px, 22px (must be 12 / 14 / 16 / 18 / 20 / 24).
- [Polish] **> 5 chart series** in a single chart.
- [Polish] **Donut without center number**.

### Cross-layer
- [Critical] **New token added without Brand Book amendment** — `--accent-soft`, `--ink-50` invented locally.
- [Brand-rule] **Duplicate components** — `Button` + `Btn` + `IconButton` + `IconBtn`.
- [Polish] **Heading 60px inside a product screen** (reserved for marketing hero).
- [Polish] **Body text < 16px** (never shrink for density). Control labels and popup rows are exempt — their size comes from the §8.0 tier.

---

## Severity → action mapping

| Severity | Action |
|---|---|
| **Critical** | MUST fix in the relevant layer. Block the layer commit if any remain after apply. |
| **Brand-rule** | SHOULD fix. Apply automatically if a recipe exists; flag if not. |
| **Polish** | Apply if cheap; otherwise list in the final summary as follow-up. |

---

## Lockstep with `/laba-design-system`

This file's rule list MUST stay in lockstep with the sibling audit skill's Mode A checks (at `~/.claude/plugins/marketplaces/laba-mvp-design-marketplace/plugins/laba-mvp-design/skills/laba-design-system/SKILL.md`). When either skill's rule set changes, update the other in the same commit. Drift between them is a governance bug — see Brand Book §12.5 for the deprecation policy.
