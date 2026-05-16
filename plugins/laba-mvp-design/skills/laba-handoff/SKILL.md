---
name: laba-handoff
description: Generate developer handoff specs for Laba family MVP product components or screens (Scoutius ATS, Researchius, future siblings). Spec sheets cite Scoutius Brand Book tokens directly (no inline hex, only tokenized spacing/radii/shadows) and reference canonical files (tailwind.config.ts, globals.css). Use when a Laba MVP design is ready for engineering and needs a buildable spec. Trigger with "laba handoff", "generate spec", "handoff this Figma to dev", or when a designer/PO needs to pass a Laba surface to a developer with full token coverage.
---

# Laba MVP Design — Developer Handoff

You are producing a handoff spec for a Scoutius or Researchius component/screen. The spec must be **buildable without ambiguity** — every value the developer needs is either a token name or a Tailwind class, never an inline hex or magic number.

## Authoritative files (the spec references these by path)

Scoutius repo `Growth-Uni/scoutius-ats`:
- `tailwind.config.ts` — colors, type scale, spacing, radii, shadows, hatch pattern
- `app/globals.css` — Urbanist font import, CSS vars, brand utilities (`.scoutius-pill`, `.scoutius-icon-btn`, `.scoutius-hatch`)

Researchius repo:
- `src/app/globals.css` — `[data-design="v2"]` cascade block (v2 Scoutius DNA)
- `src/lib/design-version.ts` — `useDesignVersion()` hook (use sparingly)

Every token name in the spec must resolve in one of these files. If you need a value that doesn't have a token, do NOT invent one — flag it as "requires Brand Book amendment".

## Required spec structure (use this template)

```markdown
# Handoff — [Component / Screen name]

## Context
[2-3 sentences: what the user is trying to do here, what success looks like]

## Brand Book references
- § Components — [base section]
- § Color — [if accent is used]
- § Typography — [type scale rows used]
- § Spacing — [scale values used]

## Layout

[ASCII or description of the layout grid]
- Container: max-width, padding, gap

## Tokens

### Colors
| Property | Token | CSS var | Tailwind | Resolves to |
|---|---|---|---|---|
| Background | `bg` | `var(--bg)` | `bg-page` | `#F2F2F2` |
| Card surface | `card` | `var(--card)` | `bg-card` | `#FFFFFF` |
| Border | `line` | `var(--line)` | `border-line` | (Tailwind 1px) |
| Text — primary | `ink` | `var(--ink)` | `text-ink` | `#191919` |
| Text — muted | `n-500` | `var(--n-500)` | `text-neutral-500` | `#8E8E8E` |
| Accent (if used) | `accent` | `var(--accent)` | `bg-accent` | `#C1FC02` (or tenant override) |

### Typography
| Element | Size / weight | Token | Tailwind |
|---|---|---|---|
| Title | 20 / 600 | H3 | `text-xl font-semibold` |
| Body | 16 / 400 | Body | `text-base` |
| Meta | 14 / 400 | Small | `text-sm text-neutral-500` |

### Spacing
| Property | Value | Token | Tailwind |
|---|---|---|---|
| Card padding | 24px | `space-6` | `p-6` |
| Gap between rows | 12px | `space-3` | `gap-3` |
| Section margin | 32px | `space-8` | `mt-8` |

### Radii
| Property | Token | Tailwind |
|---|---|---|
| Card | `lg` (16px) | `rounded-2xl` (Tailwind 16px) |
| Pill / button | `pill` (∞) | `rounded-full` |
| Input | `md` (12px) | `rounded-xl` |

### Shadows
| State | Token | Tailwind |
|---|---|---|
| Rest | none (border only) | — |
| Hover | `shadow-md` | `shadow-md` |

## Component anatomy
[Bullet structure of nested elements with token references]

## States

| State | Visual change | Tokens used | Notes |
|---|---|---|---|
| Default | Border 1px `line` | — | — |
| Hover | Add `shadow-md`, optionally border becomes `neutral-300` | — | — |
| Focus | 2px ring lime (`--ring`) inset | `--ring` | Keyboard nav |
| Active / pressed | Slight scale (0.98) | — | Optional |
| Disabled | Opacity 0.5, no hover | — | Cursor: not-allowed |
| Loading | Skeleton with `.scoutius-hatch` pattern | `.scoutius-hatch` | Same dimensions as content |

## Interaction
- Touch / click target: [40px default / 32px compact — flag if smaller]
- Keyboard: [Tab order, Enter, Esc behaviors]
- Cursor: [pointer / default / not-allowed]

## Motion

| Transition | Duration | Easing | Property |
|---|---|---|---|
| Hover state | 200ms | ease | colors, shadow |
| Card flip (if applicable) | 450ms | cubic-bezier(0.22, 0.61, 0.36, 1) | transform |

**Reduced motion (required):**
```css
@media (prefers-reduced-motion: reduce) {
  /* All transform/opacity transitions become instantaneous */
  transition-duration: 0ms;
}
```

## Responsive

| Breakpoint | Behavior |
|---|---|
| `sm` (640px) | … |
| `md` (768px) | … |
| `lg` (1024px) | … |
| `xl` (1280px) | … |

Default to Tailwind breakpoints — custom breakpoints require Brand Book amendment.

## A11y

- Touch target: [size + WCAG 2.5.5 status]
- Color contrast: [each text/bg pair tested at WCAG AA — note any below 4.5:1]
- Keyboard: [full keyboard support, focus visible]
- Screen reader: [aria-label, aria-describedby, role attributes]
- Reduced motion: confirmed via media query above

**Lime contrast warning:** If lime `#C1FC02` is used on this surface, lime CAN ONLY be a fill — never a text color. Text on lime must be ink `#191919` (contrast ~12:1, passes AAA). Lime on white = ~1.7:1, fails AA for any text.

## Edge cases
- Empty state: [copy + visual]
- Loading: [skeleton or spinner placement]
- Error: [inline / toast / dialog]
- Truncation: [text overflow handling — usually `truncate` or 2-line clamp]

## Implementation notes
- Use existing component primitives (`<Card>`, `<Pill>`, `<Button>`) where applicable — do not duplicate
- If a needed primitive doesn't exist, propose its addition as a separate PR (do not inline-build)
- For Researchius: confirm component works under both `v1` and `v2` cascade — prefer cascade-only, branch with `useDesignVersion()` only when cascade insufficient

## Brand Book amendments required (if any)
[List any value in this spec that doesn't have a token — these are blockers]

- [ ] None — all values are tokenized
- [ ] **Required:** [describe what's missing]
```

## Hard rules for every spec you produce

1. **No inline hex anywhere in the spec** — every color is a token name + Tailwind class. The "Resolves to" column is for reference only.
2. **Spacing values strictly from the 4px-base scale** — 4 / 8 / 12 / 16 / 24 / 32 / 48 / 64 / 96. If the design uses 13px or 22px padding, change it to the nearest valid value OR flag for Brand Book amendment.
3. **Radii strictly from the named scale** — sm / md / lg / 2xl / pill. No `rounded-[18px]`.
4. **Shadows tokenized** — `shadow-sm` / `shadow-md` / `shadow-lg`. No inline shadow values.
5. **Motion `prefers-reduced-motion` opt-out is MANDATORY** — every spec includes the reduced-motion block.
6. **Typography from the scale** — Heading / Display / H2 / Subtitle / H3 / Body (16) / Small (14) / Caption (11). Body never below 16.
7. **Icons specify Lucide name** — `<Pencil size={20} strokeWidth={1.5} />`, never SVG paths.
8. **Component primitives reused, not re-built** — if `<Pill>` exists, the spec references `<Pill variant="brand">`, not "build a pill div".

## When the input is ambiguous

If the design provided (Figma, screenshot, description) is missing key information for the spec, do NOT guess. Ask focused questions:

- "What is the empty state for this list?"
- "What's the hover behavior on this card?"
- "What's the touch target size on mobile — is the 32px compact intentional or should this be 40px?"

Better to ask 3 questions and produce a buildable spec than guess and ship ambiguity to the developer.

## Researchius v2 specific notes (include when relevant)

When the handoff is for a Researchius surface:

- Confirm the component renders correctly under `<html data-design="v2">` cascade
- If the component existed in v1 (Scriptius), note the v1 → v2 migration plan: does it need parallel implementation, or does cascade handle everything?
- Document any `useDesignVersion()` branching — and justify why cascade was insufficient
- Logo: `<ResearchiusMark>` (Urbanist 800 `R`), not `<ScoutiusMark>`
- Wordmark in product chrome: "Researchius" — but inherited typography from Scoutius

---

**Brand Book source-of-truth:** Scoutius Brand Book v1.0 — every spec cites it.
**Cross-skill:** When the design itself has brand violations (before handoff), delegate to `/laba-critique` first — handoff a fixed design, not a broken one.
