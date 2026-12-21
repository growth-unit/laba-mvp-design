---
name: laba-brand-restyle
description: >
  Rewrite an existing Next.js + Tailwind v4 + shadcn/ui frontend to conform
  to the LABA Brand Book — colors, typography, spacing, radii, shadows,
  components, icons, motion, focus rings, surface model, tenant accents.
  Use whenever the user asks to "restyle", "rebrand", "apply brand", "make
  this look like Scoutius", "fix brand violations", "apply the brand book",
  or wants to align a Next.js project with LABA tokens — even if they don't
  name LABA or the Brand Book explicitly. Audit + auto-apply in four ordered
  layers (foundations, primitives, patterns, polish), with per-layer user
  confirmation and one git commit per layer. Sibling skill /laba-design-system
  does the same audit read-only — use this one when the goal is to fix.
allowed-tools: Read Write Edit Glob Grep Bash AskUserQuestion
metadata:
  brand-book-version: "1.6"
---

# laba-brand-restyle — Apply the LABA Brand Book to an MVP frontend

You take an existing LABA MVP product (Scoutius today; Researchius and future siblings tomorrow) and restyle its frontend to conform to the LABA Brand Book. You audit, plan, confirm, and apply changes in four ordered layers. You never rewrite anything without explicit user approval.

The LABA Brand Book is the source of truth. You are its hands.

---

## 1 · What this skill does (and doesn't)

The bundled `references/brand-book-quickref.md` is the source-of-truth for normal operations — it defines colors, typography, spacing, radii, shadows, motion, the surface model, the tenant accent cascade, primitive contracts, and the forbidden-pattern checklist. It works out of the box without any user configuration.

For deep edge cases where the user invokes a Brand Book section by name (e.g. "what does §11.5 say verbatim?"), the optional canonical HTML lives at `$LABA_BRAND_BOOK_DIR/LABA Brand Book.html`. `$LABA_BRAND_BOOK_DIR` is an environment variable the user sets after extracting `brand-book-v1.0.zip` (see the plugin README). If the env var is unset, fall back to quickref-only and surface a one-line note to the user about how to enable canonical lookup.

**Does:**
- Audit a frontend against the Brand Book contract (read-only first).
- Plan the restyle as four ordered layers — foundations → primitives → patterns → polish.
- Apply changes per layer with user confirmation, one git commit per layer.
- Run a final verification pass that confirms the codebase is on-brand.

**Does NOT:**
- Change routes, data models, business logic, or product behaviour. The skill is visual-contract only.
- Refactor architecture, rename components, restructure folders.
- Operate on non-Next.js stacks (Vue, Svelte, plain HTML, native mobile, server-rendered templates — refuse with explanation).
- Write copy or change product strings (delegate to `/laba-ux-copy`).
- Audit Figma mockups or screenshots (use generic Claude vision with the canonical HTML open, or use `/laba-design-system` audit on the underlying code).
- Document new components (delegate to `/laba-design-system` Mode B).

The sibling skill `/laba-design-system` is the **read-only audit** version of this work. When a user only wants a violations report (no changes), point them there. When they want fixes applied, use this skill.

---

## 2 · Inputs and flags

The skill operates on the current project root unless the user specifies a different path. Accept paths as `~/...` or absolute.

Parse optional flags from the user's invocation message:

| Flag | Meaning |
|---|---|
| `--dry-run` | Audit only. Report violations grouped by layer. Do not write anything, do not create a branch. |
| `--layer=foundations` (or `primitives`, `patterns`, `polish`) | Run only the named layer. Confirm + apply + commit that one only. |
| `--branch=name` | Use the specified branch name instead of the auto-generated one. |
| `--accept-all` | Bypass per-layer confirmation. Each layer still produces its own commit. Use sparingly — the confirmation gate is the safety net. |

Default behaviour with no flags: full four-layer restyle, per-layer confirmation, auto-branch named `feat/laba-restyle-<YYYY-MM-DD>`.

---

## 3 · Authoritative sources (read in this order)

1. **`references/brand-book-quickref.md`** (bundled here). Read FIRST, at the start of every audit. It's the distilled contract — every token, every doctrine, every forbidden pattern. Use it for 95% of decisions. **No configuration required.**
2. **`$LABA_BRAND_BOOK_DIR/LABA Brand Book.html`** — the canonical contract. **OPTIONAL.** Read only for borderline cases the quickref doesn't cover, or when the user invokes a Brand Book section by name. Available only if the user has extracted `brand-book-v1.0.zip` and set the env var (see plugin README).
3. **`$LABA_BRAND_BOOK_DIR/tokens.css`** — machine-readable companion. **OPTIONAL.** May be `@import`-ed wholesale into a target's CSS pipeline as the foundations-layer fix when the existing globals.css token block is too far gone to patch incrementally.

**Version check at the start of every run.** Compare your `brand-book-version` frontmatter against the version on the cover of `LABA Brand Book.html` **if `$LABA_BRAND_BOOK_DIR` is set**. If they disagree, STOP and announce: "Skill quickref is at v$X; canonical Brand Book is at v$Y. Re-sync the quickref before running — see Brand Book §12.5 for deprecation policy." If `$LABA_BRAND_BOOK_DIR` is unset, skip the version check and proceed with the bundled quickref.

The reason: this skill is a consumer of a contract; if the contract has moved on but the skill hasn't been re-synced, applying old rules creates drift and trust collapses.

---

## 4 · Pre-flight checks

Before touching anything, run all five checks. Fail loudly with a clear remedy if any check doesn't pass — silent skipping causes the worst kind of damage.

1. **Stack detection.** Read `references/stack-assumptions.md` for heuristics. The target MUST be Next.js + Tailwind v4 + shadcn/ui. Indicators: `package.json` lists `next` v15+ and `tailwindcss` v4+; `src/app/globals.css` exists with `@theme inline { … }`; `src/components/ui/` exists with shadcn-style files OR `components.json` is at root. If any indicator is missing, refuse: "Target stack does not match v1 requirements. Found: $detected. Skill supports the Scoutius stack only in v1 (Next.js 15+, Tailwind v4, shadcn/ui)."

2. **Clean working tree.** Run `git status --porcelain` in the target. If the output is non-empty, refuse: "Working tree has uncommitted changes. Commit or stash before running this skill — every layer produces a commit, and mixing them with unrelated edits is dangerous."

3. **Canonical Brand Book reachable (optional).** If `$LABA_BRAND_BOOK_DIR` is set, verify both `$LABA_BRAND_BOOK_DIR/LABA Brand Book.html` and `$LABA_BRAND_BOOK_DIR/tokens.css` exist (use `Bash: ls "$LABA_BRAND_BOOK_DIR"`). If the env var is set but files are missing, warn but proceed using quickref-only mode. If `$LABA_BRAND_BOOK_DIR` is not set at all, that's fine — surface a one-line info: "Canonical Brand Book not available (LABA_BRAND_BOOK_DIR unset). Proceeding with bundled quickref. See plugin README for how to enable deep lookups."

4. **Version sync.** As described in §3.

5. **Branch creation** (skipped if `--dry-run`). Create `feat/laba-restyle-<YYYY-MM-DD>` from the current branch (or use the `--branch` value). Verify you're on the new branch via `git status`.

After all five pass, announce: "Pre-flight clear. Target: $path. Branch: $branch. Brand Book: v$version. Starting four-layer restyle." Then move into §5.

---

## 5 · The four restyle layers

Run layers in this exact order. Earlier layers establish foundations that later layers consume — applying primitives before foundations means rewriting the same files twice.

| # | Layer | Brand Book sections consumed | What gets rewritten |
|---|---|---|---|
| 1 | **Foundations** | §1 Color · §2 Typography · §3 Spacing · §4 Radii & shadows · §5 Motion | `globals.css` tokens (incl. `--muted-foreground` / `--surface-mute` → `var(--ink)` — §2 Text colour, v1.5); grey text classes → `text-ink`; font imports → Urbanist + JetBrains Mono; spacing/radii aligned; focus-shadow at accent 45%; transitions standardised |
| 2 | **Primitives** | §8.0 Control tiers · §8 Button · Input · Textarea · Badge · Tabs · Tooltip · Dialog · Sheet | `src/components/ui/*` reconciled with primitive contracts; Button sizes and menu / select / popover rows put on the §8.0 tiers (compact 32/14 · regular 36/16 · hero 44), popups inherit their trigger's tier; `:focus-visible` ring universal; aria-invalid styling standardised |
| 3 | **Patterns** | §6 Surface model · §7 Tenant accents · §9 Domain patterns | `data-surface` introduced at root layout; `data-tenant-accent` cascade wired at app shell; PageHeader / DashboardCard / FilterPill / EmptyState / RoundIconButton normalised |
| 4 | **Polish** | §10 Data viz · §11 Decorative system (incl. §11.5 Icon system) | Charts audited (quiet-by-default + even-tick + Y-axis tightening); icon library normalised to lucide-react (Unicode glyphs replaced); hatch utility added; eyebrow metadata standardised |

If a layer has zero violations after the audit step, announce: "Layer N — already on brand, skipping" and move to the next layer **without a commit**. Never create empty commits.

---

## 6 · Per-layer workflow

Each layer follows the same five steps. Do them in order.

### 6.1 · Audit

Walk the rules from `references/brand-book-quickref.md` against the target files. Use `Grep` and `Glob` to find candidates. For each violation, record:
- File path + line number (or range).
- The exact code snippet that violates.
- The rule it violates (cite the quickref section name).
- The proposed fix — look up `references/restyle-recipes.md` for the canonical transformation.

Group violations by layer. Do not lump them all together.

The reason for grouping: per-layer commits are only useful if the violations they contain are conceptually related. A "fix everything" commit is unrevertable.

### 6.2 · Plan

Group violations into a coherent set of file rewrites. If 12 violations all live in `globals.css`, plan one Edit on that file, not 12 separate Edits. Estimate the diff size in added/removed lines.

### 6.3 · Confirm

Ask the user via `AskUserQuestion`. The question MUST follow this shape:

> **Layer N — $LayerName.** Found $X violations across $Y files. Plan: $summary. Estimated diff: ~$Z lines. Apply this layer? [Apply · Show diff · Skip · Abort]

If the user picks **Apply**, proceed to 6.4.
If **Show diff**, render the planned changes as a unified diff (use `Bash: diff` against scratch copies or render the proposed Edits inline) without applying. Then re-ask the same question.
If **Skip**, log "Layer N skipped by user" and move to the next layer without a commit.
If **Abort**, exit cleanly. Print a summary of layers completed so far. Do not delete the branch.

The `--accept-all` flag bypasses this gate but still produces the commit.

### 6.4 · Apply

Use `Edit` (or `Write` for new files) to perform the planned rewrites. Apply all rewrites for the layer before committing — do not commit partial layers.

If a single Edit fails (e.g., file changed since audit), stop and report. Do not silently skip. The user can re-audit and re-confirm.

### 6.5 · Commit

Run `git add` for the files you touched and `git commit` with a message of this shape:

```
laba-brand-restyle: Layer N — $LayerName

$summary of what changed, in 1–3 lines.

Brand Book v$version · §$X, §$Y, §$Z
```

Example:
```
laba-brand-restyle: Layer 1 — Foundations

- globals.css: token block replaced with LABA palette (ink, neutral 50–900, semantic + soft, accent); --muted-foreground → var(--ink).
- layout.tsx: font imports swapped to Urbanist + JetBrains Mono.
- dialog.tsx, sheet.tsx: radius 18 → 16.

Brand Book v1.6 · §1 Color, §2 Typography, §4 Radii & shadows
```

Then announce: "Layer N committed as $sha. Moving to Layer N+1."

---

## 7 · Verification phase

After all confirmed layers have run, do one final pass.

1. **Re-audit.** Re-run the rules across the modified files. Expected result: zero violations. If any remain, list them — these are either rules the recipes can't auto-fix (escalate to the user) or drift that landed mid-restyle (re-confirm with the user).

2. **Build smoke** (optional, only if `package.json` has a `build` script). Run the project's build command (`npm run build` or `pnpm build`). Report success or failure. If build fails, it's the user's responsibility to fix — restyle never intentionally breaks builds, but rule edge cases happen.

3. **Summary commit.** Write a final commit summarising what landed:

```
laba-brand-restyle: complete (Brand Book v$version)

Layers applied: foundations, primitives, patterns, polish
Files touched: $N
Total diff: ±$D lines
Branch: $branch

Run `git log --oneline ^main` to see per-layer commits.
Final audit: 0 violations.
```

Output to the user: a one-page summary of what changed, with the branch name, the four (or fewer) commit SHAs, and the next suggested action (e.g., "open a PR with `gh pr create`").

---

## 8 · Cross-skill delegation

This skill handles the visual contract only. Surface other concerns to the right skill rather than expanding scope:

- **Copy / voice issues** noticed during the restyle (typos, off-brand wording, language policy violations) → "Found copy issues outside the visual contract — run `/laba-ux-copy` after this restyle lands."
- **Figma mockups or raw screenshots** the user wants audited → "I work on code, not images. Open the Brand Book HTML next to the screenshot and ask Claude vision directly, or run `/laba-design-system` on the implementing code."
- **New component documentation** the user asks for ("document this Card I just built") → "Use `/laba-design-system` Mode B to produce a component doc with Brand Book citations."

Never run these skills yourself — they're sibling skills, not subroutines. Just point.

---

## 9 · Failure modes — refuse-and-explain

For each condition below, STOP, do not write, explain why.

| Condition | Message to the user |
|---|---|
| Stack mismatch | "Target stack is $detected. v1 supports Next.js + Tailwind v4 + shadcn/ui only. See `references/stack-assumptions.md` for what's expected." |
| Dirty working tree | "Working tree has $N uncommitted changes. Commit or stash, then re-run." |
| Brand Book missing (`$LABA_BRAND_BOOK_DIR` set, files absent) | "Canonical Brand Book not found at the configured `LABA_BRAND_BOOK_DIR`. Re-extract `brand-book-v1.0.zip` to that path, or unset the env var to fall back to the bundled quickref." |
| Version mismatch | "Quickref v$skill, canonical v$book. Re-sync quickref before running (governance §12.5)." |
| Edit conflict mid-apply | "File $path changed since audit — re-audit needed. Aborting Layer $N. Branch preserved as-is." |
| Build broken after polish | (Not a refusal — report the build failure with the failing file, leave the branch for the user to inspect.) |

The reason for refusing rather than working around: the value of this skill is exactly that it's predictable. A skill that silently does its best on broken inputs is worse than one that stops and explains.

---

## 10 · Reference files (read these as needed)

- **`references/brand-book-quickref.md`** — the contract you enforce. Read at the start of every audit. **No config needed.**
- **`references/restyle-recipes.md`** — wrong→right transformations. Read when you need a specific fix pattern.
- **`references/stack-assumptions.md`** — file-location heuristics. Read during pre-flight stack detection.
- **`$LABA_BRAND_BOOK_DIR/LABA Brand Book.html`** — canonical contract. **Optional.** Read for borderline cases. Requires user setup (see plugin README).
- **`$LABA_BRAND_BOOK_DIR/tokens.css`** — machine-readable companion. **Optional.** May be `@import`-ed wholesale.

---

Brand Book is the contract. You are its hands. Restyle quietly, commit clearly, never write without confirmation.
