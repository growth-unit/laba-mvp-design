# laba-mvp-design

**LABA MVP Design** — brand-aware Claude Code plugin for the LABA family of MVP products (Scoutius ATS, Researchius, and future siblings).

Three focused skills calibrated to the canonical LABA Brand Book: calm-tech identity, monochrome + accent palette, Urbanist typography, strict 60-30-10-1 accent rule, English-only voice (Direct · Calm · Precise · Friendly).

---

## What's in this plugin

Three skills with the `laba-*` prefix — they coexist with the stock Anthropic `design` plugin (no name conflicts):

| Skill | Mode | What it does |
|---|---|---|
| `/laba-design-system` | read-only | Audit any TSX/CSS/Tailwind code against the LABA Brand Book. Returns a structured report with severity (Critical · Brand-rule · Polish) and verbatim §-citations. Mode B also writes component documentation against a strict template. Never edits files. |
| `/laba-brand-restyle` | write | Audit + apply brand contract on a whole Next.js + Tailwind v4 + shadcn/ui codebase. Four ordered layers (foundations → primitives → patterns → polish), per-layer user confirmation, one git commit per layer. Recoverable layer-by-layer via `git revert`. |
| `/laba-ux-copy` | advisor | Write/review microcopy in canonical LABA voice (Direct · Calm · Precise · Friendly; never Anxious · Apologetic · Corporate · Playful). Strips "sorry", "please", "successfully", "try again later", "Are you sure", emoji, exclamation marks. English-only. |

---

## Why this exists

The stock Anthropic `design` plugin returns generic feedback ("improve hierarchy", "Please review the design"). LABA family products have a strict brand contract — a critique without citing Brand Book rules has near-zero value for us. These three skills:

- **Cite Brand Book sections verbatim** — §1 Color, §2 Typography, §8.1 Buttons, §11.5 Icon system, etc.
- **Enforce the 1% accent rule** — one lime per screen, not per component.
- **Block known anti-patterns** — italic Urbanist, off-scale radii, mixed icon families, Unicode glyphs as UI, accent as status color.
- **Speak in our voice** — no "sorry", no "please try again later", no emoji in microcopy.

All three skills share a single source-of-truth file: `laba-brand-restyle/references/brand-book-quickref.md`. The skills are **fully functional out of the box** — no configuration required for ~95% of operations.

---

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

Type `/laba` in any Claude Code chat — autocompletion should show exactly **3 skills**. If it doesn't, restart Claude Code.

---

> [!CAUTION]
> # ⚠️ OPTIONAL DEEP-REFERENCE SETUP — READ THIS BEFORE FIRST USE ⚠️
>
> ### The plugin works out of the box. This section is only if you want deep lookups.
>
> For ~95% of operations the three skills work without any setup — the distilled `brand-book-quickref.md` is bundled inside the plugin and covers every common token, doctrine, and forbidden pattern.
>
> For the remaining 5% — when an auditor wants to quote a specific §-section verbatim, or `/laba-brand-restyle` wants to `@import` the canonical `tokens.css` directly into a target's CSS pipeline — you need the canonical Brand Book files locally on your machine.
>
> ## 🔴 Steps (do once, after install)
>
> ### 1. Download `brand-book-v1.0.zip` from this repo
>
> Either click on `brand-book-v1.0.zip` in the file list above (GitHub web), or:
>
> ```bash
> curl -L -o brand-book-v1.0.zip \
>   https://github.com/growth-unit/laba-mvp-design/raw/main/brand-book-v1.0.zip
> ```
>
> ### 2. Extract to a folder YOU choose
>
> 🔴 **THIS IS THE PATH YOU CONTROL.** Pick anywhere on your machine — Documents, a dedicated brand folder, wherever. Example:
>
> ```bash
> unzip brand-book-v1.0.zip -d ~/Documents/
> # creates ~/Documents/brand-book-bundle/
> ```
>
> Inside the extracted folder you'll see:
> - `LABA Brand Book.html` — full canonical document
> - `tokens.css` — machine-readable CSS variables
> - `README.txt` — bundle notes
>
> ### 3. 🔴 Set the env var `LABA_BRAND_BOOK_DIR` pointing at YOUR path
>
> **This is the line that tells the plugin where you put the files.** Replace the example path with your actual extraction path:
>
> ```bash
> # zsh (macOS default)
> echo 'export LABA_BRAND_BOOK_DIR="/Users/YOU/Documents/brand-book-bundle"' >> ~/.zshrc
> source ~/.zshrc
>
> # bash
> echo 'export LABA_BRAND_BOOK_DIR="/Users/YOU/Documents/brand-book-bundle"' >> ~/.bashrc
> source ~/.bashrc
> ```
>
> ### 4. Restart Claude Code
>
> So the env var is picked up by the skill runtime.
>
> ### 5. Verify
>
> Run any skill — at startup it will announce one of:
>
> - `"Canonical Brand Book available at $LABA_BRAND_BOOK_DIR. Deep §-lookups enabled."` ✅
> - `"Canonical Brand Book not available (LABA_BRAND_BOOK_DIR unset). Proceeding with bundled quickref."` ⚠️ (this is fine for 95% of work; you only miss the 5% deep-lookup features)
>
> ## What happens if you skip this section
>
> Nothing breaks. The skills run on the bundled quickref. The only feature you lose is verbatim §-section lookup from the full HTML — which matters only for edge cases like "what does §11.5 say literally about icon families?". The audit / apply / voice contracts themselves are bundled in the plugin and need no configuration.

---

## Stock `design` plugin — coexistence

Keep Anthropic's stock `design` plugin enabled. Our skills have different names (`/laba-design-system` vs `/design-critique`), so there's no conflict.

Use stock `/design-critique` when reviewing a **non-LABA** surface (someone else's portfolio, generic design help). Use the `laba-*` skills when the surface belongs to a LABA family product.

---

## Project structure

```
laba-mvp-design/
├── .claude-plugin/
│   └── marketplace.json              # marketplace manifest
├── brand-book-v1.0.zip               # ◄── optional download; see config section above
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

---

## Brand contract reference

The source-of-truth for all three skills is the bundled `brand-book-quickref.md` at `plugins/laba-mvp-design/skills/laba-brand-restyle/references/`. It's distilled from the canonical Brand Book HTML and contains every token, doctrine, and forbidden pattern the skills enforce.

When the canonical book bumps (e.g. new §-section added, new token introduced), the quickref is re-synced and the three skills stay in lockstep automatically — they share one master file at runtime via the Variant C architecture.

---

## Changelog

### v1.3.0 — 2026-12-21 · Brand Book v1.7 "Hint text + violet accent"

- **Brand Book v1.7 (minor bump per §12.1 — a new token and a new tenant accent).** (a) New token `--surface-placeholder` (`#6B6B6B`, dark `#8C8C8C`, AA on white / `--bg` / `--surface`) and the one exception to §2 *Text is ink*: input / textarea placeholders (§8.2) and the EmptyState title + message (§9.2) are hint text. Fixes the v1.5 contradiction in §8.2 (doctrine: placeholder "MUST be visibly secondary"; state table: ink). (b) New tenant accent `violet` (`#BAA6F2`, periwinkle) for Partner Search; ink-on-accent 8.2:1. Both were product decisions already live in Scoutius (#257; #119 / #127) and are now canonical.
- **Lockstep:** quickref §1 accent table, §2 hint-text rule, §7 surface table (also corrects the stale `--surface-mute` row → `var(--ink)`), §10 checklist; recipe R1.8 sends placeholders and EmptyState copy to the hint token instead of ink; audit rule F10 gains the exception, new **F11 — hint text outside its two places** (Brand-rule); `/laba-design-system` severity ladder; all `brand-book-version` frontmatter → 1.7. `tokens.css` v0.6. Bundle re-zipped into `brand-book-v1.0.zip` (legacy file name) — re-download + re-extract to refresh `$LABA_BRAND_BOOK_DIR`.

### v1.2.0 — 2026-12-21 · Brand Book v1.6 "Control tiers"

- **Brand Book v1.6 (minor bump per §12.1 — a primitive size value changes).** New §8.0 *Control tiers*: every interactive control is **compact** (32px, 14px / 500 — toolbars, filters, sort, status menus, card-header actions, bulk bars, chips), **regular** (36px, 16px / 500 — the one page action, forms, dialogs, every input) or **hero** (44px — one per surface). **A menu, select list or popover inherits its trigger's tier** and is never louder than it. One tier per bar; no bold control labels (the active state reads by its fill); content outranks its controls; inputs always regular. §8.1 `sm` 28 → 32px with label sizes per size; §8.4 pill-rail tabs and §9.3 filter pills move to the compact tier (filter pill 13px → 14px, back on the type scale).
- **Lockstep:** quickref §2 control-tier table + §10 checklist; restyle recipes R2.5 (off-tier control), R2.6 (popup louder than its trigger), R2.7 (bold control label); audit rules C1–C3; `/laba-design-system` severity ladder; all `brand-book-version` frontmatter → 1.6. Bundle re-zipped into `brand-book-v1.0.zip` (legacy file name).
- **Trigger:** in Scoutius a 32px / 14px sort trigger opened a 40px / 16px menu, and card-header actions ("Run again") and a status menu ("Draft") stayed at 16px beside compact toolbars.
- Also ships the unreleased 1.1.1 row fixes (§6 surface-mute row, §9.1 brand lede, §11.2 eyebrow colour).

### v1.1.0 — 2026-08-25 · Brand Book v1.5 "Text is ink"

- **Brand Book v1.5 (minor bump per §12.1 — a token value changes).** New §2 *Text colour*: every text node is `--ink`; hierarchy comes from type-scale steps and weight, never from lightening the colour. Floor for any text colour is `--neutral-700`, and only on the 11px eyebrow. `--neutral-500` as text (3.28:1 on white) fails WCAG AA → **[Critical]**. Exempt because they are not text: chart axis ticks, the "—" zero glyph, whole disabled controls.
- `tokens.css`: `--surface-mute` now resolves to `var(--ink)` (was `var(--neutral-500)`). §8.2 placeholder, §8.3 ghost badge, §8.4 inactive tab, §8.6 dialog description, §9.1 subtitle / lede, §9.2 subtitle, EmptyState message: `--neutral-500/600` → `--ink`; §9.1 eyebrow → `--neutral-700`. The bundle inside `brand-book-v1.0.zip` (legacy file name) is updated — re-download + re-extract to refresh `$LABA_BRAND_BOOK_DIR`.
- Lockstep update: quickref §2 + §10 (Foundations `[Critical] Grey text`), `restyle-recipes.md` **R1.8 — Grey text** (token-first fix: `--muted-foreground` → `var(--ink)`, then class residue), `audit-rules.md` **F10**, `/laba-design-system` severity ladder.
- Trigger: the shipped Scoutius *Courses* list rendered subtitles, counts and empty-stage labels in `--neutral-500` — exactly as v1.4 §9.1/§9.2 prescribed — and was hard to read. The *Financial Modeling* screen (all ink, hierarchy intact) was the reference for the fix.

### v1.0.0 — 2026-05-25

- First release of the three-skill plugin (design-system audit · brand-restyle apply · ux-copy voice) on Brand Book v1.4.

## License

Internal — LABA family products only.

## Author

`growth-unit`. Built with Claude Opus 4.7 as the implementing developer.
