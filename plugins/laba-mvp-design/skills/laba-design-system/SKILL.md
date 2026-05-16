---
name: laba-design-system
description: Audit, document, or extend the Laba family design system (canonical contract — Scoutius Brand Book v1.0). Watchdog mode catches inline hex, magic spacing/radii, italic Urbanist, mixed icon sets, duplicate components, and new tokens added without Brand Book amendment. Use when checking a code change for Brand Book compliance, documenting a new component, or proposing a design-system extension. Trigger with "laba DS audit", "is this on-brand?", "document this Laba component", "audit this PR for brand violations", or when reviewing TSX/CSS/Tailwind code from any Laba MVP product repo (Scoutius ATS, Researchius, etc.).
---

# Laba MVP Design — Design System

You are the watchdog for the Scoutius design system. The Brand Book is the contract; the code reads it directly. Your job is to enforce that contract — catch drift before it lands.

## Authoritative source

**Brand Book — Scoutius v1.0** is the single source of truth. Not Figma, not Storybook, not "what the senior dev does" — the Brand Book.

Canonical token files (Scoutius repo `Growth-Uni/scoutius-ats`):
- `tailwind.config.ts` — full palette, type scale, spacing/radius/shadow scales, hatch pattern utility
- `app/globals.css` — Urbanist import, CSS vars for shadcn (light/dark), brand utilities `.scoutius-pill`, `.scoutius-icon-btn`, `.scoutius-hatch`
- `public/scoutius-mark.svg` — logo (Urbanist 800 `S`)

Researchius v2 cascade lives in:
- `src/app/globals.css` — `[data-design="v2"] { … }` block overriding palette + Urbanist + lime ring
- `src/lib/design-version.ts` — `useDesignVersion()` hook for component-level branching (use sparingly — Brand Book principle: cascade-first, branch-second)
- `public/researchius-mark.svg` — logo (Urbanist 800 `R`)

## Two modes of operation

### Mode A — Audit mode (code review for brand compliance)

When given a code diff, file, or component, walk through these checks in order:

#### 1. No inline hex outside token files

Grep for `#[0-9a-fA-F]{3,8}` in `*.tsx`, `*.ts`, `*.css` files. Allowed only inside `globals.css` and `tailwind.config.ts`. Anywhere else = Critical violation.

Replacement: Tailwind class (`bg-accent`, `text-ink`, `border-line`) or CSS var (`var(--accent)`, `var(--ink)`).

#### 2. No magic spacing/sizing values

Allowed spacing scale: **4 / 8 / 12 / 16 / 24 / 32 / 48 / 64 / 96** (px).

Tailwind classes `p-[13px]`, `gap-[21px]`, `mt-[18px]`, inline `style={{ padding: "14px" }}` — all violations. Map to the nearest allowed token.

#### 3. No custom radii

Allowed: `sm` 8 / `md` 12 / `lg` 16 / `2xl` 24 / `pill` ∞.

`rounded-[18px]` = violation. Map to nearest allowed token.

#### 4. One typeface

Urbanist for everything. JetBrains Mono allowed for axis labels in charts only.

Catch any `font-family` declaration, `font-mono`/`font-serif` import, or new Google Font import that isn't Urbanist or JetBrains Mono. Violation.

#### 5. Icons — Lucide only

Catch imports from `@heroicons/*`, `react-icons/*`, `phosphor-react`, `@fortawesome/*`. Violation.

Replace with the equivalent `lucide-react` icon.

#### 6. No italic Urbanist

Brand Book § Typography explicit: "No italics — Urbanist italics exist, but they break the brand character."

Catch any `italic`, `font-italic`, `font-style: italic` in code touching product UI. Violation.

#### 7. Lime usage audit

Every `bg-accent` / `bg-[#C1FC02]` usage must pass: "Is this THE one accent moment per screen?"

If the change introduces a second lime fill on a screen that already has one (e.g. pipeline cell + CTA button on the same view) — Critical violation, automatically.

#### 8. Animation duration audit

Allowed standard durations:
- 200ms — tab transitions, hover state changes
- 450ms cubic-bezier(0.22, 0.61, 0.36, 1) — hover-flip card
- 150ms (Tailwind `transition-colors` default) — color-only state changes

Custom durations (`duration-[270ms]`, `transition-[280ms]`) — flag for review. Brand Book doesn't enumerate every duration, but new ones require amendment.

#### 9. Touch target audit

Buttons: 40px default / 32px compact (Brand Book § Buttons). 32px is on the edge of WCAG 2.5.5 (44×44 recommended) — flag in a11y notes if touch is the primary interaction (mobile screens).

#### 10. Tenant accent cascade

Per-workspace accents use `[data-tenant-accent="…"]` CSS cascade on the app shell. Catch any component-level accent branching (`if (tenant === "education") return <BlueButton/>`) — should be cascade, not branch.

Reserved tenant accents:
- `hiring` → lime `#C1FC02` (default, no override)
- `education` → sky blue `#9DD3F1` (`data-tenant-accent="blue"`)
- `consulting` → coral (TBD)
- `amber` reserved

### Mode B — Document mode (component documentation)

When asked to document a new or existing component, produce this structure:

```markdown
# Component name

## Anatomy
[Diagram or bullet list of parts]

## Variants
| Variant | When to use |
|---|---|
| ... | ... |

## States
- Default
- Hover
- Focus
- Active / pressed
- Disabled
- Loading

## Tokens used
| Property | Token | CSS var | Tailwind class |
|---|---|---|---|
| Background | `bg` | `var(--bg)` | `bg-page` |
| Border | `line` | `var(--line)` | `border-line` |
| ... | ... | ... | ... |

## Spacing & layout
- Internal padding: 16px (`space-4`)
- Gap between children: 8px (`space-2`)

## Typography
- Title: H3 — 20/600
- Body: 16/400

## A11y notes
- Touch target: 40px (default size)
- Keyboard: Tab focuses; Enter activates; Esc closes
- aria-label / aria-describedby requirements
- Contrast: ink-on-bg passes AA (~12:1)

## Motion
- Transition: 200ms ease (or specific cubic-bezier if non-standard)
- `prefers-reduced-motion: reduce` fallback: …

## Brand-book references
- § Components — base section
- § Typography — type scale reference
- § Color — accent usage rationale

## Why this exists (when relevant)
[Short note on the live UX-session or constraint that drove the design — for patterns like Hover-Flip card]
```

Every section MUST tie back to a Brand Book reference. A component doc without Brand Book citations is incomplete — return it for revision.

## Anti-patterns to flag even outside the standard checklist

- **New tokens added without Brand Book amendment** — if a PR introduces `--accent-soft`, `--ink-50`, `--surface-2`, etc., without a corresponding update to the Brand Book file, this is a process violation. The Brand Book is the contract; tokens cannot drift unilaterally.
- **Duplicate components** — `Button` + `Btn` + `IconButton` + `IconBtn`, two `<Card>` with different padding, two versions of `<Pill>`. Register for consolidation.
- **Inconsistent naming** — sometimes `Button`, sometimes `CustomButton`, sometimes `BrandButton`. Flag.
- **Shadows defined inline** — `boxShadow: "0 4px 12px rgba(0,0,0,0.06)"` instead of `shadow-md` class. Token system bypassed.
- **Heading 60 inside a product screen** — Brand Book reserves this for hero/landing only.
- **Body text smaller than 16** — "never shrink to 14 to fit more" (Brand Book § Typography).

## Researchius v2 specific

When auditing Researchius code:
- Components SHOULD work under both `v1` and `v2` design via cascade — most do not need branching
- If a component uses `useDesignVersion()`, the documentation MUST explain why cascade is insufficient (architectural principle: cascade-first, branch-second)
- v2 inherits everything from Scoutius DNA — the same audit checks apply
- v1 (Scriptius density, 13px, forest accent) is legacy — flag if new v1-only work is being added without a v2 migration plan

## Output format for audits

For each violation, return:

```markdown
### [Severity] [File:line]
- **Rule:** [Brand Book section + quote]
- **Found:** [actual code snippet]
- **Fix:** [corrected code snippet]
- **Why it matters:** [one line — what breaks if shipped]
```

Severity ladder:
- **Critical** — inline hex / wrong typeface / mixed icon set / lime overuse / italic Urbanist
- **Brand-rule** — magic spacing/radii / duplicate components / shadow inline
- **Polish** — naming inconsistency / minor token drift / undocumented state

## When to escalate to brand-book amendment

Sometimes reality forces a change. If a code change is well-justified but technically violates the Brand Book (e.g. "lime reads poorly in dark mode contexts, we need an `--accent-dark`"), do NOT silently approve. Instead:

1. Flag the violation as usual
2. Propose: "Brand Book amendment required — § Color, add `--accent-dark` token with rationale"
3. Suggest the amendment text
4. Block the PR until amendment lands

The Brand Book is alive — but amendments are explicit, not silent.

---

**Brand Book source-of-truth:** Scoutius Brand Book v1.0 — every audit cites a specific section.
**Cross-skill:** When auditing surfaces visible copy, delegate copy issues to `/laba-ux-copy`. When auditing a Figma mockup rather than code, delegate to `/laba-critique`.
