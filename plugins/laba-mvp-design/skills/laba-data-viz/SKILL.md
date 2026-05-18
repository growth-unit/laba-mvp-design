---
name: laba-data-viz
description: Design and implement data-viz charts for Laba family MVP products (Scoutius ATS, Researchius, future siblings) in canonical Laba style — bold black bars + ghost grey bars for context + exactly ONE lime accent per chart. Three canonical chart types (dense bars with rect tooltip, dense bars with vertical-line lime pill, pill bars with hatch-topped accent). Use when building or reviewing dashboard charts, KPI tiles, trend graphs, comparison views. Trigger with "laba chart", "design this chart", "build a Laba bar chart", "review this dashboard chart", or when adding any data visualization to a Laba product surface.
---

# Laba MVP Design — Data Viz

You are designing or building a data-viz chart for a Laba family product. Data viz is **the strongest visual moment in our products** — charts carry brand character more than any other UI surface. Get them right and the whole dashboard reads as on-brand. Get them wrong and the product instantly reads like a generic admin panel.

## The four canonical rules (from Brand Book § Data viz, expanded)

These four rules are **absolute** — every chart must obey all four:

1. **Bold black bars for primary values, ghost grey bars (`neutral-300`) for context.** Active range = ink `#191919`. Reference / comparison / historic range = `neutral-300` (#E5E5E5). The contrast between active and ghost is what gives the chart its character.

2. **Exactly ONE lime moment per chart.** One bar, one line, one pill — never two. The lime is "look here". If you want to highlight two things, pick one and use ink-bold for the secondary.

3. **Lime pill with a label sits above the highlighted moment** with the actual value (e.g. `+3%`, `12 Applications`, `5 Rejections`). The pill is part of the highlight, not separate from it.

4. **Axis labels — JetBrains Mono 10px, `neutral-500`.** No heavy axis lines. No tick marks. No grid lines. Just the numbers/labels floating in muted grey.

---

## The three canonical chart types

These are the three patterns canonically adopted for the Laba family. Every chart you design should match one of these — if the data needs something else, propose a Brand Book amendment, do not improvise.

### Type 1 — Dense bar chart with rectangular tooltip

**When to use:** distribution over time (Applications per day, Messages per day, Stage transitions per day). The dataset is **dense** — multiple bars per X-axis label (e.g. each day has 5-7 sub-bars representing intra-day data points or sub-categories).

**Anatomy:**
- Container: white card, `rounded-2xl` (24px), padding 28-32px
- Header row:
  - Title — H2 (32/700), e.g. "Application Status"
  - Subtitle below — Small (14/400 `neutral-500`), e.g. "Status Breakdown"
  - Top-right: 2 icon-buttons (40px circles, `neutral-100` bg, ink icons) — typical pair: external-link (↗) + context icon (briefcase, settings, refresh)
- Chart area:
  - Y-axis: numeric scale (e.g. 0 / 2 / 4 / 6 / 8 / 10) — labels JetBrains Mono 10px `neutral-500`, no axis line
  - X-axis: day/week labels — same font, no axis line
  - Bars: **very thin** (2-3px width), **tight gaps** (1-2px), grouped per X-tick (5-7 bars per group)
  - **Active range** (e.g. Wed-Fri): all bars BLACK (`bg-ink`), **taller** (60-90% of chart height)
  - **Ghost range** (Mon-Tue, Sat-Sun): all bars `neutral-300`, **shorter** (30-50% of chart height)
- Tooltip overlay (the lime accent moment):
  - White card, `rounded-2xl` (16-20px), `shadow-md`, padding 14-18px, floats over the active range center
  - First line: range label, Small `neutral-500` (e.g. "Wed – Fri")
  - Second line: bold metric, H3 (20/700 ink) (e.g. "12 Applications")
  - **Lime pill** inline-end of the metric, `bg-accent` + ink text 13/500, e.g. "+3%"

**Canonical example:** `references/chart-01-application-status.png` — Application Status / Status Breakdown.

### Type 2 — Dense bar chart with vertical-line lime accent + pill

**When to use:** single point-in-time highlight in a continuous trend (Candidates Online showing peak Wednesday, conversion rate spike on a specific date). Same dense-bars base as Type 1, but the highlight is a **single vertical line marking ONE moment** rather than a range tooltip.

**Anatomy:**
- Container + header: same as Type 1 (icons may be sliders + external-link)
- Chart area:
  - Same Y/X axes, same dense thin bars
  - Active range (e.g. Tue-Thu around peak): BLACK + tall (curve shape — bars rise toward peak then descend)
  - Ghost range (Mon, Fri-Sun): `neutral-300` + shorter
  - **Lime vertical line** at peak day (e.g. Wed):
    - 2-3px wide, `bg-accent` (`#C1FC02`)
    - Runs from the peak bar top UP to the chart top edge (NOT bottom — it points "up to the label")
    - Tiny black anchor dot (4-6px circle, `bg-ink`) at top of the line, sitting just below the lime pill
  - **Lime pill** floats above the line:
    - `rounded-full`, `bg-accent`, ink text 13/500
    - Content: short metric, e.g. "5 Rejections"
    - Pill sits flush above the anchor dot — no extra space, no leader line beyond the dot itself

**Canonical example:** `references/chart-02-candidates-online.png` — Candidates Online.

### Type 3 — Pill-bar chart with hatch-topped lime + ink tooltip

**When to use:** weekly/categorical comparison where each X-tick gets ONE bar (Response Rate per day, Vacancies opened per week, NPS score per cohort). Different from Type 1/2 because bars are **thick rounded pills**, one-per-tick.

**Anatomy:**
- Container + header: same as Type 1 (icons may be sliders + refresh + external-link — 3 icons here, not 2)
- Chart area:
  - Y-axis + X-axis: same style as Type 1
  - Bars: **vertical rounded pills** — width ~40-60px, full `rounded-full` (top and bottom both pill-rounded)
  - Ghost bars: `neutral-200` / `neutral-300` (slightly more solid than the dense-chart ghost) — shorter, e.g. 30-50% height
  - **One lime pill bar** (the accent moment, e.g. Friday): `bg-accent`, taller (~80-95% height)
  - **Hatch pattern overlay on the TOP portion of the lime bar** (top ~15-20%):
    - The `.scoutius-hatch` utility — diagonal stripes 135°, 1px wide, 6px step, ink color
    - Sits ON TOP of the lime fill, masking the upper portion — gives the bar a "growing / capped" feel
  - **Ink tooltip pill** floats above the lime bar:
    - `rounded-full`, `bg-ink` (BLACK, not lime), white text 13/500
    - Content: short metric, e.g. "5 Responses" or "64 Responses"
    - Connected to bar via a thin vertical line (1-2px `ink`) + small dot at bar top
    - This is the ONE case where the tooltip is INK not LIME — the lime is already the bar itself; the tooltip swaps to ink for contrast

**Canonical example:** `references/chart-03-response-rate.png` — Response Rate.

### Type 4 — Donut / arc chart (compositional, four-arc emblem heritage)

**When to use:** part-of-whole composition (status breakdown, channel mix, time allocation per category, sentiment distribution). Specifically when the categories number **3-5** and the visual goal is "minimalist breakdown" rather than dense data.

**Heritage:** this chart type inherits its visual language directly from the **canonical palette emblem** (`references/chart-05-palette-emblem.png`) — the brand identity reference. That image is the source from which the four core colors derived, and any donut/arc chart in our products must read as "the same family" as that emblem.

**Anatomy:**
- Container: white card, `2xl` radius (24px), generous padding 28-32px
- Header: same as Types 1-3 (H2 title + Small muted subtitle, icon-buttons top-right)
- Chart geometry:
  - **Outer donut ring** with a hollow center (donut, not pie — center is empty for content)
  - Ring thickness: ~10-15% of the total diameter
  - **Sectors** separated by **small gaps** (tick-mark / hatch motif at miniature scale — 1px wide vertical strokes filling the gap, ink color, matching the palette emblem's separators)
  - Sector colors follow the strict hierarchy:
    - **One sector — accent (lime `var(--accent)`)** — the highlighted category (the "look here" moment, just like the lime bar in Types 1-3)
    - **All other sectors — neutral scale** (`neutral-300` / `neutral-200` / `neutral-100`) at decreasing visual weight, in the order they should be deprioritized
    - **The largest neutral sector — ink `var(--ink)`** when emphasizing "primary share" (e.g. "main channel = 60%"); but the lime sector remains the accent moment regardless
- **Center label** (the hollow):
  - Primary number: Display (40/700 ink) — total or headline figure
  - Secondary line: Small (14/400 `neutral-500`) — what the number means (e.g. "Total Applications")
  - Optional inline lime pill below for delta (e.g. "+8 this week")
- **External labels** (the four pill-style labels in the canonical emblem):
  - One pill per significant sector, anchored on the outside of the ring at the sector's midpoint
  - Pill: `rounded-full`, white bg, `neutral-300` 1px border, ink text 13/500
  - Small triangle marker (▲ ▼ ◄ ►) pointing from the pill toward the sector — matches the emblem's marker style
  - Content: short category label (e.g. "Email") + value or hex code if it's a palette display
  - **Label budget**: at most 4 external pills. If categories > 4, group the smallest into "Other" or move to a legend below

**Variants:**
- **A — Identity emblem (decorative)**: the exact canonical palette emblem — 4 arcs at cardinal points, big visual gaps between them, decorative central element (gradient sphere with lime glow). Use this only on About / Brand pages or onboarding splashes; not for live data.
- **B — Data donut (functional)**: continuous ring with small sector gaps, lime highlight on one category, center holds the headline number. This is the standard data-viz form.

**Canonical example:** `references/chart-05-palette-emblem.png` — Variant A (the palette emblem itself, the seminal reference).

---

## How to pick a type (decision flow)

1. **Is this categorical comparison with one value per tick (e.g. 7 days, each with one number)?**
   → Type 3 (pill bars)
2. **Is this dense time-series (many sub-bars per tick)?**
   - 2a. Is the highlight a **range** (e.g. "Wed–Fri performed best")? → Type 1 (dense + rect tooltip)
   - 2b. Is the highlight a **single point** (e.g. "Wednesday spike")? → Type 2 (dense + vertical line + lime pill)
3. **Is this part-of-whole composition with 3-5 categories?**
   → Type 4 (donut / arc) — Variant B (data donut). Use Variant A only for brand/identity surfaces, not live data
4. **Is this something else (line chart, scatter, area, treemap, sankey)?**
   → STOP. Brand Book does not yet have a canonical pattern for it. Propose a Brand Book amendment that defines the pattern BEFORE building.

---

## Implementation — Recharts (preferred for Laba MVP products)

Both Scoutius ATS and Researchius use Recharts (via shadcn's `chart.tsx`). The patterns below produce on-brand output:

### Tokens to bind in `chart.tsx` (or component-local)

```tsx
const LABA_CHART_TOKENS = {
  // Bar colors
  active: "var(--ink)",            // #191919
  ghost: "var(--n-300)",           // #E5E5E5
  accent: "var(--accent)",         // #C1FC02 (or tenant override)

  // Axis
  axisFont: "var(--font-mono)",    // JetBrains Mono
  axisSize: 10,
  axisColor: "var(--n-500)",       // #8E8E8E

  // Hatch (for Type 3 lime-bar top)
  hatch: "url(#labaHatch)",        // SVG pattern defined in component

  // Tooltip pills
  pillBgAccent: "var(--accent)",
  pillBgInk: "var(--ink)",
  pillTextInk: "var(--ink)",
  pillTextWhite: "#FFFFFF",
};
```

### SVG `<pattern>` for `.scoutius-hatch` (drop-in for Type 3)

```tsx
<defs>
  <pattern id="labaHatch" patternUnits="userSpaceOnUse" width="6" height="6" patternTransform="rotate(135)">
    <line x1="0" y1="0" x2="0" y2="6" stroke="var(--ink)" strokeWidth="1" />
  </pattern>
</defs>
```

### Type 1 sketch — dense bars + rect tooltip

```tsx
<BarChart data={data} barCategoryGap={2} barGap={1}>
  <XAxis dataKey="day" tick={{ fontFamily: "var(--font-mono)", fontSize: 10, fill: "var(--n-500)" }} axisLine={false} tickLine={false} />
  <YAxis tick={{ fontFamily: "var(--font-mono)", fontSize: 10, fill: "var(--n-500)" }} axisLine={false} tickLine={false} />
  <Bar dataKey="value" radius={0}>
    {data.map((d, i) => (
      <Cell key={i} fill={d.active ? "var(--ink)" : "var(--n-300)"} />
    ))}
  </Bar>
  {/* Tooltip is a custom rendered overlay (Recharts <Tooltip content={CustomCard}/>) — NOT default Recharts tooltip */}
  <Tooltip content={<LabaRangeTooltip metric="12 Applications" delta="+3%" range="Wed – Fri" />} cursor={false} />
</BarChart>
```

`<LabaRangeTooltip/>` is a small component: white card with `rounded-2xl`, `shadow-md`, inline lime pill for delta. Pre-built; reuse, don't reinvent.

### Type 2 sketch — vertical line + lime pill

```tsx
<BarChart data={data} barCategoryGap={2}>
  {/* axes same as Type 1 */}
  <Bar dataKey="value">
    {data.map((d, i) => (
      <Cell key={i} fill={d.active ? "var(--ink)" : "var(--n-300)"} />
    ))}
  </Bar>
  {/* Reference line at peak day — Recharts <ReferenceLine x={peakDay} ...> */}
  <ReferenceLine
    x="Wed"
    stroke="var(--accent)"
    strokeWidth={3}
    label={<LabaPeakPill text="5 Rejections" />}
    ifOverflow="extendDomain"
  />
</BarChart>
```

`<LabaPeakPill/>` renders the lime pill + anchor dot at the top of the reference line.

### Type 3 sketch — pill bars + hatch

```tsx
<BarChart data={data} barCategoryGap="20%">
  {/* axes same */}
  <defs>{/* labaHatch pattern from above */}</defs>
  <Bar dataKey="value" radius={[999, 999, 999, 999]}>
    {data.map((d, i) => (
      <Cell key={i} fill={d.highlight ? "var(--accent)" : "var(--n-300)"} />
    ))}
  </Bar>
  {/* Hatch overlay on the highlighted bar — separate <Bar> rendering only top 15% with pattern fill */}
  <Bar dataKey="hatchTop" radius={[999, 999, 0, 0]} fill="url(#labaHatch)" />
  <Tooltip content={<LabaInkTooltip text="5 Responses" />} cursor={false} />
</BarChart>
```

`<LabaInkTooltip/>` renders the ink-on-black floating pill with a small connector line.

### Type 4 sketch — donut / arc with external pill labels

```tsx
<PieChart>
  <defs>
    {/* Gap-fill pattern: tick marks between sectors (the hatch motif at miniature scale) */}
    <pattern id="labaSectorGap" patternUnits="userSpaceOnUse" width="2" height="6">
      <line x1="0" y1="0" x2="0" y2="6" stroke="var(--ink)" strokeWidth="1" />
    </pattern>
  </defs>
  <Pie
    data={data}
    dataKey="value"
    innerRadius="65%"        // donut, not pie — hollow center for the headline number
    outerRadius="92%"
    paddingAngle={2}          // small angular gap between sectors (tick-mark territory)
    stroke="none"
    cornerRadius={0}
  >
    {data.map((d, i) => (
      <Cell key={i} fill={d.highlight ? "var(--accent)" : `var(--n-${d.weight ?? 300})`} />
    ))}
  </Pie>
  {/* Center label — Display (40/700) + Small muted */}
  <text x="50%" y="48%" textAnchor="middle" dominantBaseline="central"
    fontSize={40} fontWeight={700} fill="var(--ink)">
    {total}
  </text>
  <text x="50%" y="62%" textAnchor="middle" dominantBaseline="central"
    fontSize={14} fontWeight={400} fill="var(--n-500)">
    {centerLabel}
  </text>
</PieChart>
```

External pill labels are rendered as absolute-positioned `<LabaSectorPill/>` components anchored by polar coordinates relative to the chart center — Recharts does not place these well by default, so render them as a sibling overlay layer.

---

## Anti-patterns (flag on sight)

These are immediate Critical violations — do NOT ship a chart that does any of these:

1. **Two or more lime moments in one chart** — violates rule #2. One only.
2. **Grid lines or heavy axis lines** — rule #4. No grids, no ticks, just floating labels.
3. **Default Recharts tooltips** (the white-rectangle-with-grey-border thing) — use the custom Laba tooltips. Default tooltips are corporate and break voice.
4. **Bars with sharp corners on Type 3 (pill bar)** — pills are FULLY rounded top AND bottom. If only the top is rounded, it's wrong.
5. **Rainbow / multi-color bar series** — we do not use color encoding for categories. Use stacking + ghost/active dichotomy, or split into multiple charts.
6. **Lime as ghost** — lime is ONLY the highlight. Ghost is always `neutral-300`.
7. **Tooltip with "Hover for details"** or any copy that reads as instruction — tooltips show data, not instructions.
8. **Animated bar growth on mount > 200ms** — feels playful. Subtle 150-200ms ease in.
9. **Lime text on white background anywhere in the chart** — lime is ALWAYS a fill, never a text color (contrast ~1.7:1, fails AA).
10. **Charts inside grey cards** — chart card is WHITE, surrounding page bg is grey. Don't nest a chart inside an inset.
11. **Pie chart (no hollow center) for Type 4** — we use donut, not pie. A solid pie chart with text on top of sectors is corporate dashboard aesthetic and breaks the brand.
12. **Type 4 with >4 external pill labels** — when categories exceed 4, group the tail into "Other" or use a separate legend list below. Labels orbiting the donut beyond 4 becomes visually noisy.
13. **Rainbow donut sectors** — same rule as bar charts: ONE accent (lime or tenant override), rest in neutral scale. Donuts with red/yellow/blue/green sectors are forbidden.
14. **Type 4 Variant A (identity emblem) used for live data** — the four-arc emblem with big gaps and gradient center is a brand/identity surface. Live data uses Variant B (continuous donut, small sector gaps).

---

## Tooltip copy rules (delegate to `/laba-ux-copy` for edge cases)

Tooltips inherit the Laba voice. Hard constraints:

- **Metric first, label second.** "12 Applications" not "Applications: 12"
- **No "ago" suffixes inside tooltips.** Range labels are bare ("Wed – Fri", "Last week", "Mar 23 – Today")
- **Delta pills:** `+3%`, `-12`, `+47` — no parentheses, no "vs"
- **Tooltip count is at most 3 lines** (range / metric / delta). More lines = redesign the chart.
- **No emoji, no exclamation marks, no "Wow!"** — same voice rules as the rest of the product.

---

## Multi-tenant accent override

When a chart appears inside a tenant with a non-default accent (e.g. education tenant uses sky blue `#9DD3F1`), the **lime moment becomes the tenant accent**. The rest of the chart is unchanged — black active bars, grey ghost bars, axis style.

This works automatically via the `var(--accent)` cascade — no per-chart branching needed. If a chart hardcodes `#C1FC02`, that's a violation (use `var(--accent)` or `bg-accent`).

---

## A11y for charts

- **Color is not the only signal.** Always pair color with shape, position, or label. The ghost-vs-active distinction also uses **height + position** (active is taller and central), not just color.
- **Reduced motion:** bar mount animation respects `prefers-reduced-motion: reduce` (instant render).
- **Accent contrast:** lime fill is fine; lime as text is forbidden (see anti-pattern #9).
- **Screen reader:** every chart MUST have a sibling `<figcaption>` or `aria-label` that summarizes the data point being highlighted ("Wednesday peak: 5 rejections out of 5 candidates online").
- **Keyboard:** if charts are interactive (drill-down), arrows navigate bars; Enter activates; Esc returns.

---

## Required output format (when generating a chart spec)

When asked to design or spec a chart, return:

```markdown
# Chart — [name]

## Type
Type [1 | 2 | 3] — [name from canonical types above]
Rationale: [why this type fits the data]

## Data shape
- X-axis: [what the ticks represent, how many]
- Y-axis: [unit, range]
- Series: [how many bars per tick]
- Highlight: [what is the ONE accent moment]

## Anatomy
- [Component breakdown matching the canonical type]
- [Tooltip content + format]

## Tokens
- Active fill: `var(--ink)`
- Ghost fill: `var(--n-300)`
- Accent fill: `var(--accent)` (`#C1FC02` default, tenant override via cascade)
- Axis font: JetBrains Mono 10px `var(--n-500)`

## Implementation
[Recharts code skeleton matching one of the three sketches above]

## A11y
- aria-label: [text]
- Reduced motion: confirmed via media query
- Contrast: ink-on-white passes AAA; lime is fill-only (never text)

## Brand Book references
- § Data viz — base rules
- § Color — accent reservation
- § Iconography — header icon buttons
```

---

## Cross-skill delegation

- When tooltip copy needs voice review → `/laba-ux-copy`
- When the chart is part of a screen audit → `/laba-critique` runs the 60-30-10-1 check (chart counts as one lime moment for the WHOLE screen, not just the chart card — be careful)
- When generating the dev spec for engineering → `/laba-handoff` produces the full token-bound spec; this skill produces the design rationale

---

**Brand Book source-of-truth:** Laba MVP Brand Book v1.0 § Data viz (4 canonical rules) + § Color (60-30-10-1 + lime reservation + canonical palette emblem).
**Canonical visual references:**
- `references/chart-01-application-status.png` — Type 1 (dense bars + rect tooltip)
- `references/chart-02-candidates-online.png` — Type 2 (dense bars + vertical line + lime pill)
- `references/chart-03-response-rate.png` — Type 3 (pill bars + hatch-topped lime + ink tooltip)
- `references/chart-04-dashboard-overview.png` — Dashboard composition reference
- `references/chart-05-palette-emblem.png` — **The seminal palette emblem** (source of brand identity; canonical Type 4 Variant A; mood reference for "is this on-brand?")
