# laba-mvp-design

**Laba MVP Design** — brand-aware Claude Code plugin for the Laba family of MVP products (Scoutius ATS, Researchius, and future siblings).

A personalized fork of Anthropic's stock `design` plugin, tuned to the canonical brand contract for the Laba family: calm tech, monochrome + accent palette, Urbanist typography, 60-30-10-1 accent rule, English-only voice (Direct · Calm · Precise · Friendly).

## What's in this plugin

Six skills with the `laba-*` prefix — they coexist with the stock Anthropic `design` plugin (no name conflicts):

| Skill | What it does |
|---|---|
| `/laba-critique` | Reviews a Laba product screen against the Brand Book, returns Severity → Cited rule → Fix |
| `/laba-ux-copy` | Writes/reviews UX copy in canonical Laba voice with full DO/DON'T fewshot from Brand Book § Voice baked in |
| `/laba-design-system` | DS watchdog (read-only) — catches inline hex, magic spacing, custom radii, italic Urbanist, mixed icon sets, undocumented tokens |
| `/laba-brand-restyle` | **NEW in v0.3** · Apply counterpart to `laba-design-system` — audits AND auto-fixes brand violations in a Next.js + Tailwind v4 + shadcn/ui codebase. Four ordered layers (foundations → primitives → patterns → polish), per-layer user confirmation, one git commit per layer. Self-contained with bundled `references/brand-book-quickref.md` synced to canonical Brand Book v1.4. |
| `/laba-handoff` | Generates buildable dev specs referencing `tailwind.config.ts` / `globals.css` tokens, with mandatory `prefers-reduced-motion` block |
| `/laba-data-viz` | Designs/builds dashboard charts in canonical Laba style — 3 canonical types (dense bars + rect tooltip, dense bars + vertical line + lime pill, pill bars + hatch + ink tooltip) with Recharts code patterns |

## Why this exists (the short version)

The stock `design` plugin returns generic feedback ("improve hierarchy", "Please review the design"). Laba family products have a strict brand contract — a critique without citing Brand Book rules has near-zero value for us. These skills:

- **Cite Brand Book sections verbatim** in every output
- **Enforce the 1% accent rule** (one lime per screen, not per component)
- **Block known anti-patterns** explicitly listed in the Brand Book (3 lime cells in a pipeline row, UPPERCASE Ukrainian labels, grey-on-grey card backgrounds, italic Urbanist, lime as success color)
- **Speak in our voice** — no "sorry", no "please try again later", no emoji in microcopy, no "Are you sure you want to perform this operation"

## How to install (for teammates)

### Option A — Via Claude Code UI (recommended)

1. Open Claude Code → **Customize** → **Plugins** → **Code** tab
2. Click **"+"** (add marketplace) → paste this URL:
   ```
   https://github.com/growth-unit/laba-mvp-design
   ```
3. Claude Code clones the marketplace; the `laba-mvp-design` plugin appears as an available card
4. Click **Install** on the card
5. The five skills become available with the `laba-` prefix:
   - `/laba-critique`, `/laba-ux-copy`, `/laba-design-system`, `/laba-handoff`, `/laba-data-viz`

### Option B — Via slash command (if your environment supports `/plugin`)

```
/plugin marketplace add growth-unit/laba-mvp-design
/plugin install laba-mvp-design@laba-mvp-design-marketplace
```

### Option C — Local development (cloning the repo yourself)

```bash
# Clone this repo anywhere on your machine
git clone https://github.com/growth-unit/laba-mvp-design.git ~/projects/laba-mvp-design

# Symlink it into Claude's marketplaces directory
ln -s ~/projects/laba-mvp-design ~/.claude/plugins/marketplaces/laba-mvp-design-marketplace

# Then use Option A above, but the marketplace is already registered
```

### Verifying installation

Type `/laba` in any Claude Code chat — autocompletion should show all 5 skills.
If they don't appear, see "Troubleshooting" below.

### Troubleshooting

- **Plugin card doesn't appear after adding the marketplace** — make sure your `marketplace.json` has `version` and `homepage` fields in each plugin entry (this repo's marketplace.json is the canonical example). Restart Claude Code after marketplace registration.
- **Slash command `/plugin` not available** — your Claude environment (web / desktop) may not expose `/plugin`. Use Option A (UI) instead.
- **Skills visible but don't trigger** — check `~/.claude/settings.json` → `enabledPlugins` includes `"laba-mvp-design@laba-mvp-design-marketplace": true`. The Install button should set this automatically.

## Stock `design` plugin — coexistence

Keep Anthropic's stock `design` plugin enabled. Our skills have different names (`/laba-critique` vs `/design-critique`), so there's no conflict.

Use stock `/design-critique` when reviewing a **non-Laba** surface (e.g. someone else's portfolio, generic design help). Use `/laba-critique` when the surface belongs to a Laba family product.

## Project structure

```
laba-mvp-design/
├── .claude-plugin/
│   └── marketplace.json              # Local marketplace manifest
├── plugins/
│   └── laba-mvp-design/
│       ├── .claude-plugin/
│       │   └── plugin.json           # Plugin manifest
│       └── skills/
│           ├── laba-critique/SKILL.md
│           ├── laba-ux-copy/SKILL.md
│           ├── laba-design-system/SKILL.md
│           ├── laba-handoff/SKILL.md
│           └── laba-data-viz/
│               ├── SKILL.md
│               └── references/           # canonical chart screenshots
├── README.md
└── .gitignore
```

## Brand contract reference

All four skills are self-contained — they include the relevant Brand Book sections inline (palette, type scale, voice axes, DO/DON'T examples). They work without access to any external knowledge base.

When the underlying brand contract changes, **the skills must be updated to match**. There is no runtime fetch — the inline content is the contract.

## Status

Built **2026-05-16**. Current version: **v0.3.0** (added `/laba-brand-restyle`).

v0.3 (apply counterpart to laba-design-system):
- New `/laba-brand-restyle` skill — first **write-capable** Laba skill. Takes a Next.js + Tailwind v4 + shadcn/ui codebase, audits against Brand Book v1.4, applies fixes in four ordered layers (foundations / primitives / patterns / polish) with per-layer user confirmation and one git commit per layer.
- Bundles `references/brand-book-quickref.md` (distilled tokens + forbidden patterns), `references/restyle-recipes.md` (25+ wrong→right code transformations), `references/stack-assumptions.md` (file-location heuristics for stack detection).
- Includes `evals/fixtures/sample-mvp/` — minimal Next.js synthetic with 14+ planted violations across all four layers, for self-test before invocation on real projects.
- Tested via eval harness: 22/22 assertions passed (100% pass rate, +12 pp vs baseline without skill).

v0.2 (data-viz canonical patterns):

v0.1 (initial release):
- 4 skills (HIGHEST + HIGH priority — critique, ux-copy, design-system, handoff)
- Self-contained brand contract extracts in each `SKILL.md`
- Local marketplace structure ready for symlink install

v0.2 (data-viz canonical patterns):
- New `/laba-data-viz` skill — 3 canonical chart types (dense bars + rect tooltip, dense bars + vertical line + lime pill, pill bars + hatch + ink tooltip) with full anatomy + Recharts code skeletons + tooltip copy rules + 10 anti-patterns
- Chart reference screenshots in `references/` (drop into the folder; SKILL.md cites them by filename)
- Brand Book § Data viz expanded with the same three canonical types

What's deferred to v0.3+:
- `laba-accessibility` skill (MEDIUM-HIGH — accent contrast + reduced-motion checks)
- Research-synthesis and user-research skills (LOW priority, deferred to post-MVP)
- Test suite
- Possible new skills outside stock scope — `/brand-amend`, `/tenant-design`, `/v1-v2-migration`

## License

Internal — Laba family products only.

## Author

`growth-unit`. Built with Claude Opus 4.7 as the implementing developer.
