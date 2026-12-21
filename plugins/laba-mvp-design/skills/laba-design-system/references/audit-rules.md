---
title: "Audit rules — file globs, grep patterns, citations"
brand-book-version: "1.7"
synced: 2026-12-21
lockstep-with: "../../laba-brand-restyle/references/brand-book-quickref.md"
---

# Audit rules — operational checklist for Mode A

This file extends `brand-book-quickref.md` § Forbidden-patterns checklist with audit-specific mechanics: which files to scan, what regex to grep, what each violation looks like in source, and the exact Brand Book section to cite. Read alongside the master quickref — the quickref defines **what** is forbidden; this file defines **how to find it**.

If you find a violation that isn't in this file but feels real, flag it as `[Polish] uncodified concern` and surface it to the user — don't silently extend the rule set.

---

## File scopes

| Scope tag | Glob | What lives here |
|---|---|---|
| `code` | `**/*.{ts,tsx,jsx,js}` | All component, page, and logic code. Inline hex / magic spacing / italic Urbanist / icon imports / accent usage are all forbidden here. |
| `tokens` | `src/app/globals.css`, `tailwind.config.ts` | The **only** files where raw hex, spacing definitions, radii, shadows, and motion durations are allowed. |
| `layout` | `src/app/**/layout.tsx` | Where `data-surface` and `data-tenant-accent` attributes attach. |
| `primitives` | `src/components/ui/*.tsx` | shadcn-style primitives. Must have focus rings. |
| `charts` | `src/components/charts/**` | Recharts theme + chart components. Must use `var(--accent)`, no animation, even tick intervals. |

When auditing a single file, infer its scope from the path. When auditing a whole project, run each rule against its prescribed scope only — running `code` rules against `tokens` produces false positives.

---

## Rule table — Foundations layer (tokens, type, spacing, radii, shadows, motion)

| ID | Rule | Severity | Scope | Grep pattern | Citation | Allowed exception |
|---|---|---|---|---|---|---|
| F1 | No inline hex | Critical | `code` | `#[0-9a-fA-F]{3,8}\b` | §1 Color · "all color via tokens" | inside `globals.css` or `tailwind.config.ts` |
| F2 | No wrong typeface | Critical | `code`, `tokens` | `font-family:\s*['"](?!Urbanist\|JetBrains Mono)` | §2 Typography · "Urbanist for everything; JetBrains Mono for code/axis only" | none |
| F3 | No italic Urbanist | Critical | `code` | `\bitalic\b\|font-italic\|font-style:\s*italic` | §2 Typography · "Urbanist italics exist but break brand character" | none — strip every occurrence |
| F4 | No magic spacing | Brand-rule | `code` | `(p\|m\|gap\|space-[xy])-\[\d+px\]\|padding:\s*\d+px\|style=\{\{\s*padding` | §3 Spacing · "4px base; allowed scale 0/4/8/12/16/24/32/48/64" | values that match the scale even when expressed as `[16px]` |
| F5 | Off-scale radius | Brand-rule | `code` | `rounded-\[\d+px\]\|border-radius:\s*\d+px` | §4 Radii · "sm 8 / md 12 / lg 16 / xl 20 / 2xl 24 / pill 9999" | values matching the scale |
| F6 | Inline shadow | Brand-rule | `code` | `boxShadow:\s*['"]` | §5 Shadows · "use `--shadow-sm/md/lg/focus`" | none |
| F7 | Custom transition duration | Brand-rule | `code` | `duration-\[\d+ms\]\|transition:\s*[a-z-]+\s+\d+ms` | §6 Motion · "120 / 200 / 320 ms only" | none |
| F8 | Heading ≥ 60px in product screen | Polish | `code` | `text-6xl\|font-size:\s*60px` | §2 Typography · "max-6xl reserved for marketing hero" | landing/marketing routes only |
| F9 | Body text < 16px | Polish | `code` | `text-xs\|text-sm\b.*\b(p\|main\|article)\b` (manual review) | §2 Typography · "never shrink body for density" | labels, eyebrows, captions OK |
| F10 | Grey text | Critical (`neutral-500` or lighter) / Brand-rule (`neutral-600`) | `code`, `tokens` | `text-(neutral\|gray\|zinc\|slate\|stone)-(300\|400\|500\|600)\|text-(ink\|black)/\d+\|color:\s*var\(--neutral-(300\|400\|500\|600)\)\|--muted-foreground:\s*#\|--surface-mute:\s*var\(--neutral` | §2 Text colour · "Text is ink. Hierarchy is built from type-scale steps and weight — never from lightening the colour." | chart axis ticks in `charts` scope; `--neutral-400` on the "—" zero glyph; `disabled:opacity-50` on a whole control; `text-neutral-700` on the 11px eyebrow only; `--surface-placeholder` / `text-placeholder` on input placeholders and the EmptyState title + message (§2 Hint text, v1.7 — check placement with F11). **Always check `--muted-foreground` in `globals.css` first** — if it resolves to a grey, report ONE token violation and list the `text-muted-foreground` call sites as its consequence, not as N separate hits |
| F11 | Hint text outside its two places | Brand-rule | `code` | `text-placeholder\|var\(--(surface-)?placeholder\)` outside `placeholder:` variants, input / textarea primitives and the EmptyState component — then read each hit | §2 Text colour · "Hint text — exactly two places: input and textarea placeholders and the EmptyState title and message. Everything else stays ink." | a product's own empty-list / empty-search line that does the EmptyState job inline counts as EmptyState copy |

## Rule table — Primitives layer (buttons, inputs, dialogs, badges, tabs, tooltips)

| ID | Rule | Severity | Scope | How to detect | Citation |
|---|---|---|---|---|---|
| P1 | Missing focus ring on interactive primitive | Critical | `primitives` | Open each `ui/*.tsx`; absence of `focus-visible:` selector with `var(--shadow-focus)` or `shadow-focus` token | §5 Shadows · "focus ring is the brand signature interaction moment" |
| P2 | Two button shapes in one product | Brand-rule | `code` | Grep `rounded-(full\|pill)` AND `rounded-(md\|lg)` in button-like files | §8.1 Buttons · "pill default — pick one shape per product" |
| P3 | Status badge with full-saturation fill | Brand-rule | `code` | Grep `bg-(success\|warning\|error\|info)\b` (not `*-soft`) | §1.3 Semantic colors · "use soft pairs for fills" |
| P4 | Icon-only button without `aria-label` | Polish | `code` | Grep `<button[^>]*>\s*<(svg\|[A-Z][a-z]+Icon)\b` and check the same line/block for `aria-label` | §8.1 + a11y baseline |
| C1 | Off-tier control | Brand-rule | `code`, `primitives` | In class strings that also carry `rounded-pill` / a button variant / `role="tab"`: grep heights `\b(h\|size)-(7\|10\|11\|12)\b` (28 / 40 / 44 / 48px) and label `text-base` on toolbar, filter, sort, status-menu, card-header and bulk-bar controls. Allowed: `h-8`+`text-sm` (compact), `h-9`+`text-base` (regular, page action / form / dialog / input), `h-11` on the one hero CTA, `h-6` (`xs`) in table rows. In `primitives`, the Button `sm` size must be 32px / 14px | §8.0 Control tiers · "every interactive control belongs to exactly one of three density tiers" |
| C2 | Popup louder than its trigger | Brand-rule | `code`, `primitives` | For each `Menu` / `Select` / `Combobox` / `Popover` list: compare the row class (`min-h-*`, `py-*`, `text-*`) with its trigger's tier. Compact trigger (`h-8` / `size-8` / `text-sm`) + rows with `text-base` or `min-h-10` = violation. Shared row constants (e.g. `menuItem`, `ITEM_CLASS`) that hard-code `text-base min-h-10` and are reused under compact triggers are ONE root violation — list the call sites as its consequence | §8.0 · "everything that opens from a control inherits its tier" |
| C3 | Bold control label | Polish | `code` | Grep `font-(semibold\|bold)` inside class strings of buttons, tab / segment triggers, pills and their `active` / `data-active` / `aria-pressed` branches | §8.0 · "no bold control labels — the active state reads by its fill" |

## Rule table — Patterns layer (surface, tenant, domain)

| ID | Rule | Severity | Scope | How to detect | Citation |
|---|---|---|---|---|---|
| Pt1 | Component-level tenant accent branching | Critical | `code` | Grep `if\s*\(.*tenant.*===.*['"](edu\|hire\|consult)` | §7 Tenant accents · "cascade via `data-tenant-accent`, never component branching" |
| Pt2 | Two accent moments on one screen | Critical | per-page | Count `var(--accent)\|bg-accent\|fill="var(--accent)"` per page-level component; > 1 primary moment = violation | §1.4 · "60-30-10-1 — one lime per screen" |
| Pt3 | Status communicated via accent | Brand-rule | `code` | Grep contexts where `bg-accent` is used to mean "active/success/selected" instead of semantic token | §1.3 + §7 |
| Pt4 | Missing `data-surface` on root | Brand-rule | `layout` | Open root `layout.tsx`; if product has both brand and function pages, root MUST set `data-surface="function"` and brand pages override | §6 Surface model |

## Rule table — Polish layer (data viz + decorative)

| ID | Rule | Severity | Scope | How to detect | Citation |
|---|---|---|---|---|---|
| D1 | Mixed icon families | Critical | `code` | Grep `from\s*['"](@heroicons\|react-icons\|phosphor\|@fortawesome\|@radix-ui/react-icons)` | §11.5 Icon system · "lucide-react only" |
| D2 | Unicode glyph as icon | Critical | `code` | Grep characters `[✓✕★→⇄•←↑↓]` inside JSX text or button content (not in copy strings — those are voice, not visual) | §11.5 · "no Unicode UI affordances" |
| D3 | Filled icon from any source | Critical | `code` | Grep `fill="(?!none)"` inside JSX SVG or `*Filled\|*Solid` icon imports | §11.5 · "outline only, 2px stroke" |
| D4 | Vertical chart grid lines | Brand-rule | `charts` | Grep `<CartesianGrid[^>]*vertical=\{?true\}?` (default is true — must set `vertical={false}`) | §10.2 Chart shapes |
| D5 | Chart animation on initial render | Brand-rule | `charts` | Grep `<(Bar\|Line\|Area\|Pie)[^>]*` and check for `isAnimationActive={false}` — absence = violation | §10.2 · "quiet by default" |
| D6 | Y-axis > 5% headroom above max data | Brand-rule | `charts` | Manual review of `<YAxis domain={...}>` — fixed domain ceiling should equal `nice(max)`, not arbitrary inflation | §10.2 · "tight Y-axis" |
| D7 | Uneven X-axis tick spacing | Brand-rule | `charts` | Grep `<XAxis[^>]*interval="preserveStartEnd"` or absence of `interval={N}` | §10.2 · "fixed `interval` for even ticks" |
| D8 | Hardcoded chart accent | Brand-rule | `charts` | Grep `fill="#C1FC02"\|stroke="#C1FC02"` (and other accent hex variants) | §10.2 + §7 · "always `var(--accent)`" |
| D9 | Off-scale icon size | Polish | `code` | Grep `<svg[^>]*(width\|height)="(?!12\|14\|16\|18\|20\|24)\d+"` or `size={(?!12\|14\|16\|18\|20\|24)\d+}` | §11.5 · "scale 12 / 14 / 16 / 18 / 20 / 24" |
| D10 | > 5 chart series | Polish | `charts` | Count `<Bar\|<Line\|<Area` inside a single chart container; >5 = violation | §10.3 · "max 5 series" |
| D11 | Donut without center number | Polish | `charts` | If `<Pie[^>]*innerRadius` present → check for a sibling text/number element in the same component | §10.5 |

## Rule table — Cross-layer

| ID | Rule | Severity | Scope | How to detect | Citation |
|---|---|---|---|---|---|
| X1 | New token added without Brand Book amendment | Critical | `tokens` | Diff against last known-good `globals.css`. Any new `--foo` variable that doesn't appear in `brand-book-quickref.md` token tables = violation. | §12.3 Governance · "amendments are explicit" |
| X2 | Duplicate components | Brand-rule | `code` | Find files matching pattern `Button\|Btn\|IconButton\|IconBtn` / similar siblings across the codebase | §12.4 · "one component per concept" |
| X3 | Component shadows defined inline | Brand-rule | `code` | Subset of F6, but flag specifically inside primitives where this is more egregious | §5 |

---

## Citation phrasing — keep them verbatim

When citing the Brand Book, use the exact section reference and a short quoted phrase. **Do not paraphrase.** Examples:

✓ "Brand Book §1 Color — 'all color must come from CSS variables; raw hex is allowed only inside `globals.css`.'"
✗ "The Brand Book says we shouldn't use hex inline" — too vague, no section reference.

If the quickref has a one-line summary, use that. If not — and only if `$LABA_BRAND_BOOK_DIR` is set — quote from the canonical HTML at `$LABA_BRAND_BOOK_DIR/LABA Brand Book.html` (optional setup; see plugin README). Without the env var, cite the quickref section only.

---

## What about lockstep with `/laba-brand-restyle`?

Both skills share the same forbidden-patterns list (Brand Book §12.5 governance). If you find that an audit rule here doesn't match what `laba-brand-restyle/references/brand-book-quickref.md` says — STOP and surface the drift to the user. Do not silently use either version. Resolution requires a sync commit that updates both files together; see Brand Book §12.5 deprecation policy.

This file's `synced` frontmatter should match quickref's `synced` date when both are aligned.
