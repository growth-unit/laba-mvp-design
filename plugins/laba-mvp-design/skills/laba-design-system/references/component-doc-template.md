---
title: "Component documentation template — Mode B output structure"
brand-book-version: "1.5"
---

# Component doc template

This is the exact structure Mode B must produce. Every section ends with a Brand Book reference. A doc without references is incomplete — return it for revision rather than ship it.

Fill from the component's source code. Do not invent props, variants, or tokens. If a section can't be answered from the code (e.g. "Why does this exist?" needs product context), leave `[needs product context]` and surface the gap to the user.

---

## Template — copy this exactly and fill in

```markdown
# [Component name]

**Source:** `path/to/component.tsx`
**Brand Book version:** v1.4
**Status:** [stable · evolving · deprecated]

## 1. Anatomy

[One paragraph + bullet list of parts. Reference Brand Book §8 (primitives) or §9 (domain patterns) for which contract this component implements.]

- Container — outer layout/spacing
- [other parts...]

**Brand Book ref:** §8.X [primitive name] or §9.X [pattern name]

## 2. Variants

| Variant | When to use | Token differences |
|---|---|---|
| `default` | ... | ... |
| ... | ... | ... |

**Brand Book ref:** §[section that defines variants for this component family]

## 3. States

Walk every interactive state. If a state isn't implemented, say so — don't omit.

- **Default** — base appearance
- **Hover** — token + duration (must be `--duration-micro` 120ms or `--duration-standard` 200ms)
- **Focus** — MUST show `--shadow-focus` on `:focus-visible`. If absent, flag as a Critical bug, not a documented state.
- **Active / pressed** — token + duration
- **Disabled** — `opacity-50` or token equivalent; must not be focusable
- **Loading** — if applicable; spinner or skeleton
- **Error** — `aria-invalid` styling if applicable

**Brand Book ref:** §5 Shadows (focus ring is the brand signature interaction moment) · §6 Motion

## 4. Tokens used

| Property | Token | CSS var | Tailwind class |
|---|---|---|---|
| Background | ... | `var(--...)` | `bg-...` |
| Foreground | ... | `var(--...)` | `text-...` |
| Border | ... | `var(--...)` | `border-...` |
| Shadow | ... | `var(--...)` | `shadow-...` |
| Radius | ... | `var(--...)` | `rounded-...` |
| Padding | `space-N` | `var(--space-N)` | `p-N` |
| Gap | `space-N` | `var(--space-N)` | `gap-N` |

If any value is hardcoded (raw hex, arbitrary px), that's a violation — flag inline.

**Brand Book ref:** §1 Color · §3 Spacing · §4 Radii · §5 Shadows

## 5. Typography

- Title: `text-XX` ([size]/[line-height], weight [400/500/600/700/800])
- Body: `text-XX`
- Mono (if present): JetBrains Mono only — what context (code, axis label)

**Brand Book ref:** §2 Typography

## 6. Spacing and layout

- Internal padding: `space-N` (`Npx`)
- Gap between children: `space-N`
- Min height (if any): `Npx`
- Touch target: `40 / 32 / Npx` — note WCAG 2.5.5 (44x44) if relevant

**Brand Book ref:** §3 Spacing · §8 Primitives (touch target defaults)

## 7. Iconography (if component uses icons)

- Library: `lucide-react`
- Size used: `12 / 14 / 16 / 18 / 20 / 24` px
- Stroke: 2px, round caps and joins, `fill="none"`, color `currentColor`

If the component uses custom SVGs (allowed only for external brand glyphs — LinkedIn, Instagram, WhatsApp, Telegram) — note that and reference the product-level icon module path.

**Brand Book ref:** §11.5 Icon system

## 8. Accent usage (if component touches accent)

- Where is `var(--accent)` consumed? — exact element + condition
- Is this the screen's primary accent moment? — if the component is used in a context where the parent screen already has accent, this must defer
- Tenant cascade: does it consume `--accent` (cascading) or hardcode? — must cascade

**Brand Book ref:** §1.4 (60-30-10-1) · §7 Tenant accents

## 9. Surface awareness

- Which surface aliases does it consume? `--surface-card`, `--surface-rule`, `--surface-ink`, `--surface-mute`
- Does it work on BOTH `data-surface="brand"` and `data-surface="function"`? Test mentally — if it only looks right on one, that's a bug or an explicit single-surface contract.

**Brand Book ref:** §6 Surface model

## 10. A11y notes

- Keyboard: Tab order, Enter activation, Esc dismissal — list explicitly
- ARIA: required attributes (`aria-label`, `aria-describedby`, `role`, etc.)
- Contrast: ink-on-bg passes AA (~12:1); accent fills must have `--accent-foreground` ink, never white-on-accent
- Reduced motion: must respect `prefers-reduced-motion: reduce` — falls back to no transition

**Brand Book ref:** §5 Shadows (focus ring) · §6 Motion · §8 Primitives (touch target)

## 11. Motion

- Transition properties + durations + easings
- Reduced-motion fallback (mandatory)

**Brand Book ref:** §6 Motion

## 12. Why this exists

[Short note on the product / UX constraint that drove the design — for patterns like Hover-Flip card, Pipeline lane, Filter-pill chain. If pure shadcn primitive, just say "Standard shadcn primitive, no LABA-specific rationale."]

[needs product context] if you can't answer from the code alone.

## 13. Anti-patterns / known gotchas

[Things the next developer might try that would break the contract. Examples:
- Don't replace `Pill` with `<button rounded-lg>` — pill shape is the LABA primitive.
- Don't add a second variant with a non-token padding value — extend the variant table here first.]

## 14. References

- Brand Book sections: [list every § cited above]
- Lockstep sibling: `/laba-brand-restyle/references/brand-book-quickref.md` for tokens
- Companion: `/laba-ux-copy` for any text labels this component renders
```

---

## Filling guidance — what NOT to do

- ✗ Don't invent variants that aren't in the code (e.g. listing `"destructive"` when only `"default"` and `"ghost"` exist).
- ✗ Don't paraphrase Brand Book — quote the section number + a short literal phrase.
- ✗ Don't skip sections. If a section doesn't apply (e.g. component has no icons), write "N/A" and a one-line reason. Empty sections are confusing.
- ✗ Don't speculate on "why this exists" — leave `[needs product context]`.
- ✗ Don't promote a known-broken state ("Focus state — not implemented") as a documented design choice. If it's missing, that's a Critical audit finding, not documentation.

---

## When a component is non-trivial

For domain patterns (PageHeader, DashboardCard, FilterPillChain, EmptyState, RoundIconButton, Kanban lane) the doc will be longer. That's fine. Add a section between §1 and §2 called **"Composition"** that lists the sub-components and how they fit together.

For tiny primitives (a single `<Badge>`), sections 7, 8, 9, 13 may all be N/A — keep the template structure, just fill them tersely.
