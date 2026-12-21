---
title: "Restyle recipes — wrong → right code transformations"
brand-book-version: "1.7"
---

# Restyle recipes

Concrete transformations grouped by the four layers. When the audit finds a violation, look it up here for the canonical fix. If a violation has no recipe, escalate to the user — recipes are the only authority for auto-applied edits.

Each recipe has the same shape: rule cited from the quickref, wrong example, right example, optional notes on edge cases.

---

## Layer 1 · Foundations

### R1.1 — Inline hex in TSX/TS files

**Rule:** [Critical] Inline hex in `*.tsx`, `*.ts`, `*.jsx`, `*.js`. Allowed only in `globals.css` and `tailwind.config.ts`.

**Wrong:**
```tsx
<div style={{ background: "#191919", color: "#C1FC02" }}>…</div>
```

**Right:**
```tsx
<div className="bg-ink text-accent">…</div>
```

Or, if a CSS var is the appropriate level:
```tsx
<div style={{ background: "var(--ink)", color: "var(--accent)" }}>…</div>
```

**Notes:** Prefer the Tailwind class form when one exists. Use `var(--…)` only when interpolating with JS-derived values that can't be expressed as classes.

### R1.2 — Wrong typeface

**Rule:** [Critical] Anything that isn't Urbanist or JetBrains Mono.

**Wrong:**
```tsx
import { Inter, Geist } from "next/font/google";
const inter = Inter({ subsets: ["latin"] });
```

**Right:**
```tsx
import { Urbanist, JetBrains_Mono } from "next/font/google";
const urbanist = Urbanist({
  variable: "--font-urbanist",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700", "800"],
});
const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});
```

Apply variables to the `<html>` element via `className={`${urbanist.variable} ${jetbrainsMono.variable}`}`. Body picks up Urbanist via `font-sans` (Tailwind v4 with the `--font-sans` token bound to `var(--font-urbanist)`).

### R1.3 — Italic Urbanist

**Rule:** [Critical] `italic`, `font-italic`, `font-style: italic`.

**Wrong:**
```tsx
<em>Important note</em>
<span className="italic">Tip</span>
<p style={{ fontStyle: "italic" }}>…</p>
```

**Right:**
```tsx
<strong>Important note</strong>
<span className="font-medium">Tip</span>
<p>…</p>
```

**Notes:** Emphasis comes from weight or color, not slant. Use `font-medium` (500), `font-semibold` (600), or `text-neutral-700` rather than italic. If the source semantically needs `<em>`, override its CSS to `font-style: normal`.

### R1.4 — Magic spacing

**Rule:** [Brand-rule] Spacing values outside the 4px scale.

**Wrong:**
```tsx
<div style={{ padding: "13px", gap: "21px" }}>…</div>
<div className="mt-[18px] p-[14px]">…</div>
```

**Right:**
```tsx
<div className="p-3 gap-5">…</div>  {/* 12px and 20px — round to nearest scale step */}
<div className="mt-4 p-4">…</div>  {/* 16px */}
```

**Notes:** Round to the nearest scale value (0/4/8/12/16/24/32/48/64). When the original value sits exactly between two scale steps, prefer the larger (whitespace usually helps).

### R1.5 — Off-scale radius

**Rule:** [Brand-rule] Radii outside the scale.

**Wrong:**
```tsx
<div className="rounded-[18px]">…</div>
<div style={{ borderRadius: "11px" }}>…</div>
```

**Right:**
```tsx
<div className="rounded-lg">…</div>  {/* 16px — brand default */}
<div className="rounded-xl">…</div>  {/* 20px */}
```

### R1.6 — Inline shadow

**Rule:** [Brand-rule] Inline shadows.

**Wrong:**
```tsx
<div style={{ boxShadow: "0 4px 12px rgba(0,0,0,0.06)" }}>…</div>
```

**Right:**
```tsx
<div className="shadow-md">…</div>
```

**Notes:** Token shadow values are alpha-tuned to brand. Inline shadows bypass that and drift over time.

### R1.7 — Custom transition duration

**Rule:** [Brand-rule] Durations outside the three-step scale.

**Wrong:**
```tsx
<div className="transition-[280ms]">…</div>
<div className="duration-[270ms]">…</div>
```

**Right:**
```tsx
<div className="transition duration-200">…</div>  {/* --duration-standard */}
<div className="transition duration-300">…</div>  {/* close to --duration-large 320ms */}
```

### R1.8 — Grey text

**Rule:** [Critical] Any text node lighter than `--neutral-700`; `--neutral-600` as text is [Brand-rule]. §2 Text colour (v1.5): "Text is ink. Hierarchy is built from type-scale steps and weight — never from lightening the colour."

**Wrong:**
```css
/* globals.css */
--muted-foreground: #737373;          /* light */
--muted-foreground: #999999;          /* dark  */
--surface-mute: var(--neutral-500);   /* pre-v1.5 tokens.css */
```
```tsx
<p className="text-sm text-muted-foreground">33 courses in your scope</p>
<span className="text-sm text-neutral-500">Laba · Ukraine</span>
<span className="text-xs text-neutral-500">Applied</span>        {/* stage label under an empty cell */}
<Input placeholder="Search courses…" className="placeholder:text-neutral-400" />
<p className="text-base text-ink/60">…</p>
```

**Right:**
```css
/* globals.css — fix the token FIRST; this alone resolves most call sites */
--muted-foreground: var(--ink);       /* light and dark */
--surface-mute: var(--ink);           /* v1.5 tokens.css */
```
```tsx
<p className="text-sm text-ink">33 courses in your scope</p>            {/* size unchanged — Small already reads as secondary */}
<span className="text-sm text-ink">Laba · Ukraine</span>
<span className="text-xs text-ink">Applied</span>                       {/* same class as under a filled cell */}
<Input placeholder="Search courses…" className="placeholder:text-placeholder" />  {/* hint text — §2, v1.7 */}
<p className="text-base text-ink">…</p>
```

**Notes:** Order of operations matters — (1) `globals.css`: `--muted-foreground` → `var(--ink)` in both the light and the dark block; (2) then grep the residue: `text-(neutral|gray|zinc|slate|stone)-(300|400|500|600)`, `text-(ink|black)/\d+`, `color:\s*var\(--neutral-(300|400|500|600)\)`. Never change the size or weight while fixing the colour — the grey was doing nothing except hurting contrast (`#8E8E8E` on white = 3.28:1, fails AA). Placeholders and EmptyState copy go to the hint-text token, not to ink: add `--placeholder: var(--surface-placeholder)` (`#6B6B6B`, dark `#8C8C8C`) to `globals.css`, expose it as `--color-placeholder`, then `placeholder:text-placeholder` on inputs and `text-placeholder` on the EmptyState title + message (§2 Hint text, v1.7). Leave alone: chart axis ticks (`--neutral-500`, §10.3), the "—" zero glyph in an empty pipeline cell (`--neutral-400`), `disabled:opacity-50` on a whole control, and `--neutral-700` on the 11px mono eyebrow. If after the token fix a component *needs* a lighter text tone, that is a Brand Book amendment request (RC.1), not a local override.

---

## Layer 2 · Primitives

### R2.1 — Missing focus ring on interactive primitive

**Rule:** [Critical] No `:focus-visible` with `--shadow-focus`.

**Wrong (Button.tsx):**
```tsx
<button className="bg-ink text-white px-4 py-2 rounded-lg">…</button>
```

**Right:**
```tsx
<button className="bg-ink text-white px-4 py-2 rounded-lg focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-accent/45">…</button>
```

Or via CSS (preferred for shadcn primitives that already have a base class):
```css
.button:focus-visible {
  outline: none;
  box-shadow: var(--shadow-focus);
}
```

**Notes:** The shadcn Button in Scoutius wires this via cva's base class. If the target uses shadcn, edit the base class string, not every consumer site.

### R2.2 — Two button shapes in one product

**Rule:** [Brand-rule] pill AND rounded rect.

**Wrong:** `<Button>Save</Button>` uses `rounded-pill` somewhere and `rounded-lg` somewhere else.

**Right:** Pick one shape for the whole product. Pill (`rounded-pill`) is the LABA default per Brand Book §8.1. Walk every Button consumer, normalize the radius.

### R2.3 — Status badge with full-saturation fill

**Rule:** [Brand-rule] Status badges should use `*-soft` background pairs.

**Wrong:**
```tsx
<Badge className="bg-success text-white">Hired</Badge>
```

**Right:**
```tsx
<Badge className="bg-success-soft text-success">Hired</Badge>
```

**Notes:** Full-saturation status fills are reserved for icons and bars. Backgrounds use soft variants.

### R2.4 — Icon-only button without `aria-label`

**Rule:** [Polish] Icon-only button missing `aria-label`.

**Wrong:**
```tsx
<button onClick={onClose}><XIcon /></button>
```

**Right:**
```tsx
<button aria-label="Close dialog" onClick={onClose}><XIcon /></button>
```

### R2.5 — Off-tier control (v1.6)

**Rule:** [Brand-rule] Control height / label size matches no §8.0 tier.

**Wrong:**
```tsx
<button className="h-10 rounded-pill px-4 text-base font-semibold">Name (A–Z)</button>  {/* toolbar sort, 40px / 16px bold */}
```

**Right:**
```tsx
<button className="h-8 rounded-pill px-3 text-sm font-medium">Name (A–Z)</button>  {/* compact: 32px / 14px / 500 */}
<Button className="h-9 text-base">Add candidate</Button>                          {/* the page action: regular 36px / 16px */}
```

**Notes:** Fix the primitive first (`Button` `sm` → 32px / 14px, `default` 36px / 16px, `lg` 44px), then the ad-hoc pills. Classify each control before resizing: toolbar / filter / sort / status / card-header / bulk bar → compact; the page action, forms, dialogs, inputs → regular; one hero CTA → hero. Never shrink an input below 16px text.

### R2.6 — Popup louder than its trigger (v1.6)

**Rule:** [Brand-rule] Menu / select / popover rows are bigger than the compact trigger that opens them.

**Wrong:**
```tsx
const menuItem = "min-h-10 px-3 text-base";          // shared by every menu
<MenuTrigger className="h-8 text-sm">Sort</MenuTrigger>  // compact trigger → 40px / 16px rows
```

**Right:**
```tsx
const menuItem = { compact: "min-h-8 px-2.5 text-sm", regular: "min-h-9 px-3 text-base" };
const menuLabel = "px-2.5 py-1.5 text-xs font-semibold";
<MenuItem className={menuItem.compact}>Newest</MenuItem>
```

**Notes:** Give the shared row style a tier variant and pick it from the trigger, so one edit fixes every menu. Check indicators stay 16px; the popup radius and padding stay as §8.6 / §4 define.

### R2.7 — Bold control label (v1.6)

**Rule:** [Polish] `font-semibold` / `font-bold` on a control label or its active state.

**Wrong:** `active ? "font-semibold" : ""` on a segment trigger.

**Right:** labels `font-medium` always; the active segment is marked by its fill (`bg-card` thumb + `shadow-sm`).

---

## Layer 3 · Patterns

### R3.1 — Component-level accent branching

**Rule:** [Critical] Tenant-specific accent decided in component code.

**Wrong:**
```tsx
function CTA() {
  const tenant = useTenant();
  return tenant === "edu"
    ? <BlueButton>Continue</BlueButton>
    : <LimeButton>Continue</LimeButton>;
}
```

**Right:**
```tsx
function CTA() {
  return <Button>Continue</Button>;  // Button reads var(--accent)
}
```

And at the app shell:
```tsx
<div data-tenant-accent={tenant === "edu" ? "blue" : undefined}>
  {children}
</div>
```

**Notes:** Cascade > branching. The component knows nothing about which tenant it's serving.

### R3.2 — Two accent moments on one screen

**Rule:** [Critical] 1% accent rule.

**Wrong:** A page has the accent on both the primary CTA AND a chart focal bar.

**Right:** Pick one. The accent goes to whichever moment is the actual focal point of the page. Demote the other to `--ink` or to a neutral.

**Notes:** This is a judgment call per page. When in doubt, ask the user — but don't silently fix by making both neutral, that's worse.

### R3.3 — Status uses accent

**Rule:** [Brand-rule] Status communication via `--accent`.

**Wrong:**
```tsx
<div className="bg-accent">Saved!</div>
```

**Right:**
```tsx
<div className="bg-success-soft text-success">Saved!</div>
```

### R3.4 — Missing `data-surface` at root layout

**Rule:** [Brand-rule] Root layout has no `data-surface` attribute when the product has both brand + function pages.

**Wrong (src/app/layout.tsx):**
```tsx
<body className="min-h-full">{children}</body>
```

**Right:**
```tsx
<body className="min-h-full" data-surface="function">{children}</body>
```

And for brand pages, wrap their layout:
```tsx
// src/app/(brand)/layout.tsx
<div data-surface="brand">{children}</div>
```

**Notes:** Function is the default. Setting it explicitly at the root is a signal that the project understands the model.

---

## Layer 4 · Polish

### R4.1 — Mixed icon families

**Rule:** [Critical] lucide + Heroicons / FontAwesome / phosphor / Material.

**Wrong:**
```tsx
import { Check } from "@heroicons/react/24/outline";
import { X } from "lucide-react";
```

**Right:**
```tsx
import { Check, X } from "lucide-react";
```

**Notes:** Walk every import. Replace each non-lucide icon with its lucide equivalent. Channel icons (LinkedIn, Instagram) stay as custom SVG but in a single product-level icon module — see §11.5 of the canonical Brand Book.

### R4.2 — Unicode glyph as icon

**Rule:** [Critical] `✓`, `✕`, `★`, `→`, `⇄`, `•` inline as UI affordance.

**Wrong:**
```tsx
<button>✕</button>
<span>✓ Saved</span>
```

**Right:**
```tsx
import { X, Check } from "lucide-react";

<button aria-label="Close"><X className="size-4" /></button>
<span className="inline-flex items-center gap-1.5"><Check className="size-4" /> Saved</span>
```

**Notes:** Unicode glyphs render in whatever font the OS picks — they don't match lucide's stroke weight, line caps, or proportions. Even for "just an X", use an SVG icon.

### R4.3 — Filled icons

**Rule:** [Critical] Filled-style icons from any source.

**Wrong:**
```tsx
import { CheckIcon } from "@heroicons/react/24/solid";
```

**Right:**
```tsx
import { Check } from "lucide-react";
```

### R4.4 — Vertical chart grid lines

**Rule:** [Brand-rule] Vertical grid in Recharts CartesianGrid.

**Wrong:**
```tsx
<CartesianGrid stroke="#EFEFEF" />
```

**Right:**
```tsx
<CartesianGrid stroke="#EFEFEF" vertical={false} />
```

### R4.5 — Chart animation on initial render

**Rule:** [Brand-rule] Recharts default animation.

**Wrong:**
```tsx
<Bar dataKey="value" fill="#191919" />
```

**Right:**
```tsx
<Bar dataKey="value" fill="#191919" isAnimationActive={false} />
```

**Notes:** Apply to every Bar / Line / Pie / Area on the page.

### R4.6 — Y-axis with too much headroom

**Rule:** [Brand-rule] > 5% headroom above max data.

**Wrong:**
```tsx
<YAxis domain={[0, "auto"]} />  {/* Recharts default — adds ~10% pad */}
```

**Right:**
```tsx
const yMax = niceCeiling(Math.max(...data.map((d) => d.value)) * 1.02);
<YAxis domain={[0, yMax]} />
```

Where `niceCeiling` rounds up to a nice step (4/5/10/25/50 depending on magnitude).

### R4.7 — Uneven X-axis tick spacing

**Rule:** [Brand-rule] `preserveStartEnd` produces uneven gaps.

**Wrong:**
```tsx
<XAxis dataKey="label" interval="preserveStartEnd" />
```

**Right:**
```tsx
<XAxis dataKey="label" interval={evenTickInterval(data.length)} />
```

Where `evenTickInterval(n)` returns: `n ≤ 8` → 0; `n ≤ 16` → 1; `n ≤ 24` → 2; `n ≤ 36` → 3; `n ≤ 48` → 5; otherwise `floor(n / 8)`. Look this up in Scoutius's `src/components/charts/theme.ts` for the canonical implementation.

### R4.8 — Hardcoded chart accent hex

**Rule:** [Brand-rule] `fill="#C1FC02"` instead of `fill="var(--accent)"`.

**Wrong:**
```tsx
<Bar dataKey="rate" fill="#C1FC02" />
```

**Right:**
```tsx
<Bar dataKey="rate" fill="var(--accent)" />
```

### R4.9 — Off-scale icon size

**Rule:** [Polish] Icon sizes outside 12/14/16/18/20/24.

**Wrong:**
```tsx
<Check className="size-[19px]" />
<X width={22} height={22} />
```

**Right:**
```tsx
<Check className="size-5" />  {/* 20px */}
<X className="size-6" />        {/* 24px */}
```

### R4.10 — Donut without center number

**Rule:** [Polish] Donut chart with no centre stat.

**Wrong:** A `<PieChart>` with `<Pie innerRadius={…}>` but no absolutely-positioned label inside.

**Right:** Render a sibling `<div>` over the donut's centre with the total count + a one-word label. See Scoutius `disqualifications.tsx` for the canonical pattern.

---

## Cross-layer recipes

### RC.1 — New token added without Brand Book amendment

**Rule:** [Critical] Local invention of `--accent-soft`, `--ink-50`, `--surface-2`, etc.

**Wrong:**
```css
:root {
  --accent-soft: #E8FAB3;  /* local invention */
}
```

**Right:** Do not auto-fix. Stop and surface to the user:
> "Found `--accent-soft` in `globals.css` — not in the canonical token set. Either map to an existing token (closest match: `--success-soft`) or propose a Brand Book amendment per §12.3."

### RC.2 — Duplicate components

**Rule:** [Brand-rule] `Button` + `Btn` + `IconButton` + `IconBtn`.

**Wrong:** Multiple `<Button>`-like primitives in `src/components/`.

**Right:** Do not auto-merge — refactoring component APIs is out of this skill's scope. Surface to the user with file paths:
> "Found 3 button-like primitives: `src/components/Button.tsx`, `src/components/Btn.tsx`, `src/components/ui/button.tsx`. Consider consolidating before the next restyle pass."

### RC.3 — Heading 60px inside product screen

**Rule:** [Polish] `text-6xl` (60px) on a function-surface page.

**Wrong:**
```tsx
<h1 className="text-6xl">Reports</h1>
```

**Right:**
```tsx
<h1 className="text-3xl">Reports</h1>  {/* 32px */}
```

**Notes:** 60px is reserved for marketing hero / brand-surface pages.

### RC.4 — Body text smaller than 16px

**Rule:** [Polish] Body shrunk for density.

**Wrong:**
```tsx
<p className="text-xs">…paragraph copy…</p>
```

**Right:**
```tsx
<p className="text-base">…paragraph copy…</p>  {/* or text-sm for table cells */}
```

**Notes:** `text-xs` (12px) is allowed for meta, eyebrows, tags. Never for body paragraphs. Control labels and popup rows are exempt — size them by their §8.0 tier (compact 14px), see R2.5 / R2.6.
