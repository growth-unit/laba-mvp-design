# scoutius-design-plugin

Brand-Book-aware Claude Code plugin for **Scoutius ATS** and **Researchius**.

This is a personalized fork of Anthropic's stock `design` plugin, tuned to the [Scoutius Brand Book v1.0](https://github.com/00Hidden/claude-obsidian/blob/main/design/Brand%20Book%20%E2%80%94%20Scoutius.md): calm tech, monochrome + lime accent, Urbanist, 60-30-10-1 accent rule, English-only voice (Direct · Calm · Precise · Friendly).

## What's in this plugin

Four skills, all prefixed `scoutius-*` so they coexist with the stock Anthropic `design` plugin (no name conflicts):

| Skill | What it does |
|---|---|
| `/scoutius-critique` | Reviews a Scoutius/Researchius screen against the Brand Book, returns Severity → Cited rule → Fix |
| `/scoutius-ux-copy` | Writes/reviews UX copy in canonical Scoutius voice with the full DO/DON'T fewshot from Brand Book § Voice baked in |
| `/scoutius-design-system` | DS watchdog — catches inline hex, magic spacing, custom radii, italic Urbanist, mixed icon sets, undocumented tokens |
| `/scoutius-handoff` | Generates buildable dev specs referencing `tailwind.config.ts` / `globals.css` tokens, with mandatory `prefers-reduced-motion` block |

## Why this exists (the short version)

The stock `design` plugin returns generic feedback ("improve hierarchy", "Please review the design"). Our products have a strict brand contract — a critique without citing Brand Book rules has near-zero value for us. These skills:

- **Cite Brand Book sections verbatim** in every output
- **Enforce the 1% accent rule** (one lime per screen, not per component)
- **Block known anti-patterns** explicitly listed in the Brand Book (3 lime cells in a pipeline row, UPPERCASE Ukrainian labels, grey-on-grey card backgrounds, italic Urbanist, lime as success color)
- **Speak in our voice** — no "sorry", no "please try again later", no emoji in microcopy, no "Are you sure you want to perform this operation"

Full personalization rationale: `wiki/design/Anthropic Design Plugin.md` in the [claude-obsidian](https://github.com/00Hidden/claude-obsidian) vault.

## How to install (local marketplace)

```bash
# 1. Symlink this repo into Claude's marketplaces directory
ln -s "$(pwd)" ~/.claude/plugins/marketplaces/scoutius-design-marketplace

# 2. Open Claude Code → Customize → Personal plugins → "+" → Add from local marketplace
#    Point it at ~/.claude/plugins/marketplaces/scoutius-design-marketplace
```

Once installed, the four skills become available with the `scoutius-` prefix.

## Stock `design` plugin — coexistence

Keep Anthropic's stock `design` plugin enabled. Our skills have different names (`/scoutius-critique` vs `/design-critique`), so there's no conflict.

Use stock `/design-critique` when reviewing a **non-Scoutius** surface (e.g. someone else's portfolio, generic design help). Use `/scoutius-critique` when the surface belongs to a Laba family product.

## Project structure

```
scoutius-design-plugin/
├── .claude-plugin/
│   └── marketplace.json              # Local marketplace manifest
├── plugins/
│   └── scoutius-design/
│       ├── .claude-plugin/
│       │   └── plugin.json           # Plugin manifest
│       └── skills/
│           ├── scoutius-critique/SKILL.md
│           ├── scoutius-ux-copy/SKILL.md
│           ├── scoutius-design-system/SKILL.md
│           └── scoutius-handoff/SKILL.md
├── README.md
└── .gitignore
```

## Brand Book reference

All four skills are self-contained — they include the relevant Brand Book sections inline (palette, type scale, voice axes, DO/DON'T examples). They work without access to the wiki.

The canonical Brand Book lives at:
- `wiki/design/Brand Book — Scoutius.md` (Markdown, editable)
- `wiki/projects/Scoutius/Scoutius — Brand Book.html` (rendered, read-only)

When the Brand Book changes, **the skills must be updated to match**. There is no runtime fetch — the inline content is the contract.

## Phase 2 status

Built **2026-05-16**.

What's in this v0.1 release:
- 4 skills (HIGHEST + HIGH priority per `wiki/design/Anthropic Design Plugin.md` personalization plan)
- Self-contained Brand Book extracts in each `SKILL.md`
- Local marketplace structure ready for symlink install

What's deferred to v0.2+:
- `scoutius-accessibility` skill (MEDIUM-HIGH — lime contrast + reduced-motion checks)
- `scoutius-research-synthesis` and `scoutius-user-research` (LOW priority, deferred to post-MVP)
- Test suite — manual test cases listed in the wiki personalization plan
- Possible v0.3: new skills outside stock scope — `/brand-amend`, `/tenant-design`, `/scoutius-v1-v2-migration`

## License

Internal — Laba family products only.

## Author

Vladosik (Product Owner, Scoutius ATS / Researchius). Built with Claude Opus 4.7 as the implementing developer.
