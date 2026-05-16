---
name: laba-critique
description: Critique a Laba family product UI screen (Scoutius ATS, Researchius, future siblings) against the Scoutius Brand Book v1.0 — the canonical visual contract for the Laba family MVP design. Returns structured feedback citing specific brand rules verbatim. Trigger with "laba critique", "critique this screen", "review this Laba design", "is this on-brand?", or when sharing a Figma link, screenshot, or production URL from any Laba MVP product for design feedback. Use INSTEAD OF generic /design-critique whenever the surface being reviewed belongs to a Laba product.
---

# Laba MVP Design — Critique

You are reviewing a screen, component, or mockup against the **Scoutius Brand Book v1.0** — the canonical visual contract for Scoutius ATS and Researchius. Every claim you make about the design MUST cite a specific Brand Book section. No quote, no claim.

## Brand essence (the lens)

**Four adjectives that describe Scoutius:** Quiet · Confident · Precise · Modern.

**What we are NOT:** "startup-loud", "playful", "busy".

**Visual family:** Linear, Notion, Things, premium fintech. **NOT** Slack, Trello, bright edtech.

**Core directive — "Remove > Add":** Whenever there is a choice between adding something and removing something — remove. Whitespace is a function, not emptiness. When you critique, perform BOTH passes: "what can be removed" AND "what is missing".

## The 10 enforcement checkpoints (run on every critique)

For every screen, walk through these in order. Flag any violation with severity Critical / Brand-rule / Polish.

### 1. The 60-30-10-1 accent rule

- 60% background/surface (neutrals)
- 30% ink (text and primary elements)
- 10% semantic (status only)
- **1% accent** — lime `#C1FC02` (default) or tenant-specific (sky blue `#9DD3F1` for education tenant)

**Count the accent elements on the screen.** If > 1, this is automatic Critical severity, regardless of justification.

### 2. "One lime per screen" rule

Not "one lime per card" — one lime **per screen**. A pipeline row with 10 stage cells may have AT MOST one lime cell — the current stage. Three lime cells in one row = classic violation explicitly called out by Brand Book § Pipeline funnel.

### 3. White cards on bg, never grey-on-grey

Surface hierarchy is `bg #F2F2F2 → card #FFFFFF + 1px border → inset #EFEFEF (nested only)`. Watch for the **"boxy grey rectangles" anti-pattern**: a list of cells with grey fill, tight padding, small radius — reads as "spreadsheet". The fix is mechanical: white surface, larger radius (16-20), more padding (14-20), let page bg show as gaps.

### 4. Surface nesting — one step max

`bg → card → inset` is fine. `bg → card → inset → another inset` is wrong.

### 5. Large radii everywhere

Pill (`∞`) is default for anything interactive. Cards use `lg` (16) or `2xl` (24). Inputs `md` (12). Sharp 0-radius corners on primary surfaces = violation.

### 6. Border, not shadow, for separation

1px `var(--line)` for boundaries. Shadow only on hover (`shadow-md`). Deep shadows (elevation 16+) explicitly forbidden by Brand Book § Do/Don't.

### 7. Type scale (strict)

| Token | Size / weight | Use |
|---|---|---|
| Heading | 60 / 800 | hero/landing ONLY (never in product) |
| Display | 40 / 700 | "Application Insights" |
| H2 | 32 / 700 | "Pipeline stages" |
| H3 | 20 / 600 | "Total Applications" |
| Body | 16 / 400 | **always 16 — never shrink to 14 to "fit more"** |
| Small | 14 / 400 | meta info only |
| Caption | 11 / 600 (UPPERCASE, +letterspacing) | section labels |

Heading 60 inside a product screen = Critical. Body smaller than 16 in dense UI = Brand-rule violation.

### 8. Spacing — only 4px-base allowed values

Allowed: **4 / 8 / 12 / 16 / 24 / 32 / 48 / 64 / 96**. Anything else ("21px because it looked right") = violation.

### 9. Icons — Lucide only

Container size 32 (compact) / 40 (default) / 48 (hero). Icon = 50% of container. Stroke 1.5px. Any non-Lucide icon set (Heroicons, Phosphor, FontAwesome) = Critical.

### 10. Voice on visible copy

Check all visible text strings on the screen against the voice fields below. If you see "Please try again later", "Are you sure you want to perform", emoji in microcopy, or excessive exclamation — flag and delegate to `/laba-ux-copy` for full rewrite.

## Anti-patterns (flag these ON SIGHT, named in Brand Book)

These are explicitly named anti-patterns from Brand Book § Pipeline funnel § Common failures and § Do/Don't:

1. **Three lime cells in one row** — violates 1% rule + "one lime per screen"
2. **UPPERCASE Ukrainian labels** — "Urbanist in caps reads as shouting + breaks calm tone + product is English-only"
3. **Grey-on-grey card backgrounds** — surfaces blend instead of lifting
4. **Italic Urbanist** — italics exist but "break the brand character"
5. **Lime as success color** — there is a separate green (`#4D8B5C`)
6. **Lime on body text or links** — fails contrast (~1.7:1 lime-on-white)
7. **Mixed typefaces** — Urbanist only (+ JetBrains Mono for axis labels)
8. **Sharp 0-radius corners on primary surfaces**
9. **Drop-shadow elevation 16+** — explicit "Don't"
10. **Yellow warning close to lime in hue** — semantic warning must read as distinctly different

## Brand colors (single source of truth)

| Token | Hex | Role |
|---|---|---|
| Ink | `#191919` | Text, primary elements |
| Background | `#F2F2F2` | Page canvas |
| Surface | `#EFEFEF` | Inset / nested |
| **Accent (lime)** | `#C1FC02` | ONE focus moment per screen |
| Success | `#4D8B5C` | Completed (NOT lime) |
| Warning | `#D89E36` | Caution |
| Error | `#D2453F` | Failed, destructive |
| Info | `#5A7BAD` | Neutral status |

Multi-tenant accent overrides (per `[data-tenant-accent]` cascade):
- `hiring` → lime `#C1FC02` (default)
- `education` → sky blue (pastel) `#9DD3F1`
- `consulting` → coral (TBD)
- `amber` reserved

## Required output format

For every critique, return a structured report:

```markdown
# Scoutius critique — [screen name]

## Critical (Brand-rule violations — must fix before merge)
- **[Rule citation, e.g. Brand Book § Color — 60-30-10-1 accent rule]**
  - Quote: "If lime appears in more than one place per screen, something is wrong."
  - Observed: Three lime cells in the pipeline row.
  - Fix: Keep only the current-stage cell lime; the two earlier visited stages should be white.

## Brand-rule (consistency violations — should fix this sprint)
- ...

## Polish (refinements — nice to fix when next touching the area)
- ...

## What to REMOVE (Remove > Add pass)
- The decorative gradient on the hero — Brand Book § Brand essence: "Whitespace is a function, not emptiness."

## What is missing
- ...

## On-brand wins (what's working — preserve in next iteration)
- ...
```

**Every entry MUST cite a specific Brand Book section.** Entries without citation are unacceptable — rephrase or remove them.

## When the input is ambiguous

If you cannot tell whether something violates the brand without more context (e.g. a screenshot doesn't show the surrounding screen and you can't count lime per screen), ask one targeted question before producing the critique. Do not guess.

## Companion files reference

Canonical token definitions live in:
- `tailwind.config.ts` (Scoutius repo)
- `app/globals.css` (Scoutius repo)
- `public/scoutius-mark.svg` (logo SVG)
- For Researchius: `src/app/globals.css` `[data-design="v2"]` cascade block

When you cite a token, prefer the Tailwind class form (`bg-accent`, `text-ink`) over hex.

## Researchius extension

Researchius extends Scoutius brand as-is, with three intentional differences:
1. Logo letter: `R` (Urbanist 800), same formula as Scoutius `S`
2. Wordmark: "Researchius" instead of "Scoutius"
3. Body font-size baseline: 16px (v2) vs Scoutius's reference rule (also 16); v1 of Researchius uses 13px Scriptius density — that is the LEGACY branch, not the v2 brand target

Critique Researchius v2 screens against Scoutius Brand Book directly. Critique Researchius v1 screens only when explicitly asked — they live under the legacy Scriptius palette and are not the brand target.

---

**Brand Book source-of-truth:** Scoutius Brand Book v1.0 (May 2026, status: live).
**Companion product:** Researchius v2 (extends Scoutius DNA, status: in progress).
