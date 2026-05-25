# laba-mvp-design

**LABA MVP Design** — brand-aware Claude Code plugin for the LABA family of MVP products (Scoutius ATS, Researchius, and future siblings).

Three focused skills calibrated to the canonical LABA Brand Book v1.4: calm-tech identity, monochrome + accent palette, Urbanist typography, strict 60-30-10-1 accent rule, English-only voice (Direct · Calm · Precise · Friendly).

> ## ⚠️ v1.0.0 — BREAKING release
>
> v1.0.0 drops three skills that existed in v0.3 (`/laba-critique`, `/laba-handoff`, `/laba-data-viz`) and tightens the remaining three around a single shared `brand-book-quickref.md` (Brand Book v1.4 lockstep).
>
> **Migration:**
> - `/laba-critique` (visual critique of a screen) → use `/laba-design-system` on the underlying code instead; for raw screenshot critique, ask Claude directly with the Brand Book HTML open.
> - `/laba-handoff` (dev specs from a design) → `/laba-brand-restyle` now applies changes directly to a Next.js + Tailwind v4 + shadcn/ui codebase; dev specs are no longer the workflow.
> - `/laba-data-viz` (chart patterns) → chart rules absorbed into `/laba-brand-restyle` polish layer (Recharts theme, anti-patterns, even-tick intervals, `var(--accent)` cascade).
>
> Old skills are recoverable from git history: `git log -- plugins/laba-mvp-design/skills/laba-critique/`.

## What's in this plugin

Three skills with the `laba-*` prefix — they coexist with the stock Anthropic `design` plugin (no name conflicts):

| Skill | Mode | What it does |
|---|---|---|
| `/laba-design-system` | read-only | Audit any TSX/CSS/Tailwind code against Brand Book v1.4. Returns a structured report with severity (Critical · Brand-rule · Polish) and verbatim §-citations. Mode B also writes component documentation against a strict template. Never edits files. |
| `/laba-brand-restyle` | write | Audit + apply brand contract on a whole Next.js + Tailwind v4 + shadcn/ui codebase. Four ordered layers (foundations → primitives → patterns → polish), per-layer user confirmation, one git commit per layer. Recoverable layer-by-layer via `git revert`. |
| `/laba-ux-copy` | advisor | Write/review microcopy in canonical LABA voice (Direct · Calm · Precise · Friendly; never Anxious · Apologetic · Corporate · Playful). Strips "sorry", "please", "successfully", "try again later", "Are you sure", emoji, exclamation marks. English-only. |

## Why this exists

The stock Anthropic `design` plugin returns generic feedback ("improve hierarchy", "Please review the design"). LABA family products have a strict brand contract — a critique without citing Brand Book rules has near-zero value for us. These three skills:

- **Cite Brand Book sections verbatim** — §1 Color, §2 Typography, §8.1 Buttons, §11.5 Icon system, etc.
- **Enforce the 1% accent rule** — one lime per screen, not per component.
- **Block known anti-patterns** — italic Urbanist, off-scale radii, mixed icon families, Unicode glyphs as UI, accent as status color.
- **Speak in our voice** — no "sorry", no "please try again later", no emoji in microcopy.

All three share a single source-of-truth file: `laba-brand-restyle/references/brand-book-quickref.md`. When the canonical Brand Book bumps, this one file is re-synced and the three skills stay in lockstep (Brand Book §12.5 governance).

## How to install (for teammates)

### Option A — Via Claude Code UI (recommended)

1. Open Claude Code → **Customize** → **Plugins** → **Code** tab.
2. Click **"+"** (add marketplace) → paste:
   ```
   https://github.com/growth-unit/laba-mvp-design
   ```
3. Claude Code clones the marketplace; the `laba-mvp-design` plugin appears as an available card.
4. Click **Install** on the card.
5. The three skills become available with the `laba-` prefix:
   - `/laba-design-system`, `/laba-brand-restyle`, `/laba-ux-copy`.

### Option B — Via slash command

```
/plugin marketplace add growth-unit/laba-mvp-design
/plugin install laba-mvp-design@laba-mvp-design-marketplace
```

### Option C — Local development

```bash
git clone https://github.com/growth-unit/laba-mvp-design.git ~/projects/laba-mvp-design
ln -s ~/projects/laba-mvp-design ~/.claude/plugins/marketplaces/laba-mvp-design-marketplace
```

### Verifying installation

Type `/laba` in any Claude Code chat — autocompletion should show exactly **3 skills**. If you see 6, you have an old version cached — restart Claude Code.

### Upgrading from v0.3 to v1.0

1. Update the plugin in Claude Code (Customize → Plugins → laba-mvp-design → Update).
2. The three dropped skills (`/laba-critique`, `/laba-handoff`, `/laba-data-viz`) will disappear from autocomplete.
3. Adjust any workflows that depended on them — see Migration table at the top.

## Stock `design` plugin — coexistence

Keep Anthropic's stock `design` plugin enabled. Our skills have different names (`/laba-design-system` vs `/design-critique`), so there's no conflict.

Use stock `/design-critique` when reviewing a **non-LABA** surface (someone else's portfolio, generic design help). Use the `laba-*` skills when the surface belongs to a LABA family product.

## Project structure

```
laba-mvp-design/
├── .claude-plugin/
│   └── marketplace.json              # marketplace manifest
├── plugins/
│   └── laba-mvp-design/
│       ├── .claude-plugin/
│       │   └── plugin.json           # plugin manifest
│       └── skills/
│           ├── laba-design-system/
│           │   ├── SKILL.md
│           │   ├── references/{audit-rules.md, component-doc-template.md}
│           │   └── evals/{evals.json, fixtures/}
│           ├── laba-brand-restyle/
│           │   ├── SKILL.md
│           │   ├── references/{brand-book-quickref.md, restyle-recipes.md, stack-assumptions.md}
│           │   └── evals/{evals.json, fixtures/}
│           └── laba-ux-copy/
│               ├── SKILL.md
│               ├── references/{voice-fewshot.md, pattern-library.md}
│               └── evals/{evals.json, fixtures/}
├── README.md
└── .gitignore
```

## Brand contract reference

The canonical Brand Book lives at `~/Desktop/Vlad's Wiki/design/LABA Brand Book.html` (v1.4, internal). The plugin bundles a distilled `brand-book-quickref.md` at `laba-brand-restyle/references/` — all three skills `Read` it at runtime as the single source-of-truth (Variant C architecture: master + readers).

When the canonical book bumps, re-sync the quickref's `brand-book-version` field — the three skills will refuse to run if the version drifts (lockstep enforcement per Brand Book §12.5).

## Changelog

### v1.0.0 — 2026-05-25 · **BREAKING**

- **Removed:** `/laba-critique`, `/laba-handoff`, `/laba-data-viz`. Their functionality is absorbed by the three remaining skills (see Migration table at top).
- **Refactored:** `/laba-design-system` rewritten for Brand Book v1.4 + `references/` architecture. Read-only contract made explicit (never edits code). New `audit-rules.md` (28 rules across 5 layers with grep patterns + severity + citations) and `component-doc-template.md` (Mode B). Eval harness: 21 assertions across 3 fixtures, +9.5pp vs baseline.
- **Refactored:** `/laba-ux-copy` rewritten for Brand Book v1.4 + `references/` architecture. Stale "Phase 1.5 cleanup" narrative removed. New `voice-fewshot.md` (24 DO + 19 DON'T rows + per-word "why banned" rationale) and `pattern-library.md` (8 per-situation templates with adjacent-pattern disambig). Eval harness: 16 assertions across 3 fixtures, +6.25pp vs baseline.
- **Unchanged:** `/laba-brand-restyle` (v0.3.0 release stands; the master `brand-book-quickref.md` it owns now also serves as SSOT for the two other skills).
- **Architecture:** All three skills now share a single `brand-book-quickref.md` master at `laba-brand-restyle/references/`. One file = one drift point when Brand Book v1.5 ships.

### v0.3 (2026-05-25 · pre-1.0)

- Added `/laba-brand-restyle` — first write-capable LABA skill. Audits + applies brand contract on Next.js + Tailwind v4 + shadcn/ui projects. Four-layer workflow with per-layer commits. 22/22 eval assertions (+12pp vs baseline).

### v0.2 (2026-05-19)

- Added `/laba-data-viz` (3 canonical chart types with Recharts patterns). _Removed in v1.0._

### v0.1 (2026-05-16)

- Initial 4 skills (`/laba-critique`, `/laba-ux-copy`, `/laba-design-system`, `/laba-handoff`). Three of these were removed in v1.0; only `/laba-ux-copy` and `/laba-design-system` survive (rewritten).

## License

Internal — LABA family products only.

## Author

`growth-unit`. Built with Claude Opus 4.7 as the implementing developer.
