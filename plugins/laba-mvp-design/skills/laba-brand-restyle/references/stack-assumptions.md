---
title: "Stack assumptions — Next.js + Tailwind v4 + shadcn/ui"
brand-book-version: "1.4"
---

# Stack assumptions

`laba-brand-restyle` supports exactly one frontend stack: Next.js + Tailwind v4 + shadcn/ui. This file documents what that means concretely — what files are expected to exist, where, and what shape they should have. Use this during pre-flight stack detection and during apply.

If the user has a local clone of a known on-brand LABA project (e.g. their own internal reference implementation), they may point at it via the env var `LABA_REFERENCE_PROJECT_DIR`. When unsure how something looks in a real on-brand project, check `$LABA_REFERENCE_PROJECT_DIR` if it's set. If unset (default), rely on the rules in this file alone — no real-world peek needed for normal operation.

---

## Stack detection — pre-flight indicators

The target MUST satisfy all four indicators below. If any fail, refuse with the message in SKILL.md §9.

### 1 · `package.json` shape

```json
{
  "dependencies": {
    "next": "^15.0.0" or higher,
    "react": "^18 or 19",
    "tailwindcss": "^4.0.0" or higher,
    "lucide-react": "any version"
  }
}
```

Verify with: `cat package.json | grep -E '"next"|"tailwindcss"|"lucide-react"'`.

Notes:
- Tailwind v3 is NOT supported in v1. Refuse with: "Tailwind v3 detected. v1 of this skill supports Tailwind v4 only."
- React 18 or 19 is fine.
- Next.js below 15 is not supported (App Router shape assumed).
- `lucide-react` may be missing on a fresh project — that's not a refusal condition, but the polish layer will add it as a dependency.

### 2 · `globals.css` with Tailwind v4 inline theme

Path: `src/app/globals.css` (App Router default).

Expected shape:
```css
@import "tailwindcss";

@theme inline {
  --color-…
  --font-…
  --text-…
  --radius-…
  --shadow-…
}

:root {
  --ink:   …;
  --bg:    …;
  /* etc */
}
```

The `@theme inline { … }` block is the canonical Tailwind v4 marker. If missing, the project is probably Tailwind v3 with a `tailwind.config.ts` — refuse.

### 3 · shadcn/ui presence

Path: `components.json` at repo root OR `src/components/ui/` exists with at least 3 of these files:
- `button.tsx`
- `input.tsx`
- `dialog.tsx`
- `badge.tsx`
- `tabs.tsx`

`components.json` is the modern shadcn marker. The folder fallback covers projects that were set up before `components.json` was standard.

### 4 · App Router structure

Path: `src/app/` exists and contains a `layout.tsx`. The Pages Router (`src/pages/`) is NOT supported in v1.

---

## File-location map

The following table maps Brand Book concepts to expected file locations. Use these when generating Edit calls.

| Concept | Expected file | Notes |
|---|---|---|
| All design tokens (color, type, spacing, radii, shadows, motion) | `src/app/globals.css` | The `@theme inline { … }` block + `:root { … }` raw values |
| Font imports + variable wiring | `src/app/layout.tsx` | `next/font/google` imports, applied to `<html>` className |
| Root `data-surface` attribute | `src/app/layout.tsx` (root) | Default `"function"` |
| Brand-surface sub-layout | `src/app/(brand)/layout.tsx` if it exists; otherwise create one | Optional; only needed if the product has brand-surface pages |
| App-shell `data-tenant-accent` | `src/app/(app)/layout.tsx` or equivalent | The "logged-in" layout that wraps every authenticated page |
| Primitives | `src/components/ui/*.tsx` | shadcn-style; one file per primitive |
| Domain components | `src/components/<domain>/*.tsx` | e.g. `src/components/charts/`, `src/components/vacancy/` |
| Chart theme | `src/components/charts/theme.ts` | Exports `CHART_COLORS` and helpers like `evenTickInterval()` |
| Channel icons (custom SVG exceptions) | `src/components/messaging/channel-icon.tsx` (or similar) | Single product-level icon module — see §11.5 |

If a path on the target diverges from these, log the divergence as part of the audit report. Do not auto-relocate files.

---

## Pre-flight script (paste-ready)

When running pre-flight, execute this check from the target's root:

```bash
# Run from inside the target project
test -f package.json || { echo "no package.json"; exit 1; }
grep -q '"next"' package.json || { echo "not a Next.js project"; exit 1; }
grep -q '"tailwindcss"' package.json || { echo "no Tailwind"; exit 1; }
test -f src/app/globals.css || { echo "no src/app/globals.css"; exit 1; }
grep -q '@theme inline' src/app/globals.css || { echo "not Tailwind v4"; exit 1; }
test -f src/app/layout.tsx || { echo "no src/app/layout.tsx"; exit 1; }
test -f components.json -o -d src/components/ui || { echo "no shadcn"; exit 1; }
test -z "$(git status --porcelain)" || { echo "uncommitted changes"; exit 1; }
echo "pre-flight OK"
```

If every line passes, the stack is compatible and the working tree is clean. Proceed to layer 1.

---

## When the target is non-Scoutius (e.g., Researchius)

Some assumptions soften slightly for products beyond Scoutius:

- The product MAY use a different folder name than `(app)` for its authenticated shell — look for any `layout.tsx` that wraps multiple sibling pages.
- The product MAY have its own `data-design="v2"` cascade on top of the LABA defaults (Researchius does). Leave that cascade in place; do not interfere with version-level overrides during restyle.
- The product MAY have its own icon module name (e.g. `src/lib/icons/`); search for any file that exports custom SVG channel icons.

When in doubt, surface the divergence to the user rather than guessing. The skill should never silently relocate files or rename modules.

---

## Stacks explicitly refused in v1

- Tailwind v3 (config-file based).
- Plain CSS / CSS Modules / styled-components / Emotion / vanilla-extract.
- Vue, Svelte, SolidJS, Astro.
- React Native, Expo, native mobile.
- Server-rendered templates (Rails ERB, Django templates, Laravel Blade).
- Static-site generators (Eleventy, Hugo, Jekyll).
- Plain HTML + JS.

Each of these is a legitimate stack, but the recipes in `restyle-recipes.md` assume Tailwind v4 utility classes and `@theme inline` token routing. Other stacks need different recipes — that's a v2 question, see SKILL.md §9 and the canonical Brand Book §12 governance.
