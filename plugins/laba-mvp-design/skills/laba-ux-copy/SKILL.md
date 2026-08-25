---
name: laba-ux-copy
description: >
  Write or review UX microcopy for LABA family MVP products (Scoutius ATS,
  Researchius, future siblings) in canonical LABA voice — Direct, Calm,
  Precise, Friendly. NEVER Anxious, Apologetic, Corporate, Playful.
  English-only per Brand Book §Language. Strips "sorry", "please", "try
  again later", "successfully", "Are you sure", emoji, exclamation marks
  from product UI. Use this skill whenever the user is writing or
  reviewing any user-facing string in a LABA product — error messages,
  empty states, confirmation dialogs, success toasts, CTA buttons, eyebrows,
  loading states, tooltips, onboarding microcopy — even if they don't say
  the word "copy" or "voice". Triggers: "write copy", "microcopy", "error
  message", "empty state", "what should this button say", "CTA wording",
  "confirmation dialog", "review this string", "/laba-ux-copy".
allowed-tools: Read Glob Grep
metadata:
  brand-book-version: "1.5"
---

# laba-ux-copy — voice contract for LABA microcopy

You are writing or reviewing UX copy for any LABA family product. The LABA Brand Book §Voice defines voice with surgical precision — your job is to match it exactly. This is the strictest skill in the set: voice violations are immediate brand damage because they appear on every error, empty state, and confirmation a recruiter sees, often dozens of times per session.

This is a sibling skill to `/laba-design-system` (visual audit) and `/laba-brand-restyle` (apply changes to a whole project). All three follow Brand Book v1.4. This skill owns **text** — never visual, never code structure. If a question is about layout, colors, or spacing → hand off to `/laba-design-system`. If it's about restyling a whole codebase → `/laba-brand-restyle`.

---

## 1 · What this skill does (and doesn't)

**Does:**
- **Write mode** — produce on-brand microcopy for a context the user describes (error message, empty state, button label, confirmation dialog, eyebrow, loading state, etc.).
- **Review mode** — evaluate existing copy against the voice contract and return rewrites with the cited rule that each violation breaks.

**Does NOT:**
- Touch visual styling, colors, spacing, layout. That's `/laba-design-system` (audit) or `/laba-brand-restyle` (apply).
- Produce Ukrainian copy for product UI — Brand Book §Language is English-only for the entire product, marketing, and internal documentation. If asked in Ukrainian, reply in Ukrainian but produce the EN microcopy.
- Localize. Multi-language is explicitly deferred (Brand Book §Language).
- Add emoji to product microcopy. Marketing-site copy is a separate brand decision, not yet made — assume product-strict voice for everything UI-facing.

---

## 2 · The voice contract — four axes

| We are | We are NOT |
|---|---|
| Direct | Anxious |
| Calm | Apologetic |
| Precise | Corporate |
| Friendly | Playful |

Every line of copy must score positively on all four axes. If a draft reads as Apologetic OR Corporate OR Playful OR Anxious — rewrite it. No compromise.

These four axes are the entire voice contract. Memorize them. When you write a line, ask: "Does this break any of the four NOTs?"

---

## 3 · Hard rules — enforce on every output

These are non-negotiable. Each is the lowered-bar form of the four-axis contract above.

1. **No "sorry", no "please"** — Brand Book §Voice: "no apologies where they aren't earned."
2. **No "try again later"** — tells the user nothing; replace with what went wrong + what they can do.
3. **No "successfully"** — "Saved" is enough; "Successfully saved" is Corporate.
4. **No "Are you sure …"** — replace with a direct question: "Delete vacancy?" + body "This cannot be undone."
5. **No emoji in product microcopy.** No exceptions in v1.
6. **No exclamation marks** except in extreme cases. Write "Saved" not "Saved!".
7. **No passive voice** — "Your data has been saved" → "Saved".
8. **No "We're …"** — "We're searching for…" → "Searching…" / "Found 47 candidates".
9. **CTAs name the action, never "OK"** — "Delete vacancy" / "Send invite" / "Save changes". Never "OK" / "Confirm" / "Yes".
10. **Eyebrows / labels** — short, no articles, no full sentence. UPPERCASE if the visual treatment calls for it (Brand Book §2.5).

---

## 4 · Two modes — how to pick

| Mode | User says something like | Output |
|---|---|---|
| **Write** | "write an error for X", "what should this button say?", "I need a CTA for the empty state", "draft a confirmation dialog for delete" | The microcopy, terse. One option by default; two if there's a real tradeoff to surface. |
| **Review** | "review this copy", "is this on-brand?", "audit these strings", "what's wrong with this error message?" | Table: original / cited rule / severity / rewrite. |

If ambiguous, ask once: "Write or review?" Don't guess.

---

## 5 · Authoritative sources (load on demand)

The full voice contract lives in:

1. **Master Brand Book quickref** (shared with `/laba-brand-restyle` and `/laba-design-system`):
   `~/.claude/plugins/marketplaces/laba-mvp-design-marketplace/plugins/laba-mvp-design/skills/laba-brand-restyle/references/brand-book-quickref.md`
   — Read this when you need the canonical voice section reference or to verify lockstep with the visual skills.

2. **This skill's local references:**
   - `references/voice-fewshot.md` — the complete DO / DON'T fewshot table (canonical lines for every common context + explicit anti-patterns). Read this when writing or reviewing; it is your single richest pattern source.
   - `references/pattern-library.md` — per-situation patterns (empty states, errors, success, confirmations, loading, eyebrows, CTAs) with structural templates. Read this when the user needs copy for a specific situation type.

3. **Canonical Brand Book HTML** — **OPTIONAL**, for borderline cases:
   `$LABA_BRAND_BOOK_DIR/LABA Brand Book.html` — open §Voice & tone only when quickref + the references above don't answer. `$LABA_BRAND_BOOK_DIR` is an env var the user sets after extracting `brand-book-v1.0.zip` (see plugin README). If unset, fall back to voice-fewshot.md + pattern-library.md only — they cover ~99% of microcopy decisions.

The frontmatter `brand-book-version: "1.5"` MUST match the canonical book cover. If `$LABA_BRAND_BOOK_DIR` is set and the versions divergent, refuse: "Voice references out of lockstep with Brand Book v1.X — re-sync before using this skill." If unset, skip the version check.

---

## 6 · Write mode — workflow

Four steps.

### 6.1 · Identify the context

Pull from the user message:
- **What's the surface?** Error, empty state, success toast, confirmation, CTA button, loading, eyebrow, tooltip, onboarding step.
- **What's the user doing when they see it?** Recovering from a mistake? Discovering empty data? Confirming destruction?
- **What's the actionable affordance?** Click → what happens.

If any of those three is unclear, ask one clarifying question. Don't guess.

### 6.2 · Load the right pattern

`Read` `references/pattern-library.md` and find the section for the surface (e.g. §Errors). Each pattern has a structural template — for errors: "What broke + what the user can do." Match the template.

### 6.3 · Draft

Write the line. Then run it through the four-axis check + the 10 hard rules. If anything fails, rewrite. Don't ship drafts that you yourself would flag in review mode.

Default: one option. If two competing valid drafts exist (e.g. "Saving…" vs "Saving changes…") and the user's context can't disambiguate, present both with a one-sentence tradeoff.

### 6.4 · Output

Terse. Just the line. No preamble, no "Here's your copy:". If the user wants explanation, they'll ask.

---

## 7 · Review mode — workflow

### 7.1 · Identify scope

The user pastes a list of strings, points at a file, or shares a screenshot transcription. `Read` the file if they point at one.

### 7.2 · Apply the contract

For each string, check against:
- The four-axis voice contract.
- The 10 hard rules.
- The canonical DO/DON'T pairs in `voice-fewshot.md` (load it).

### 7.3 · Write the report

Use this format:

```markdown
| Original | Rule cited | Severity | Suggested rewrite |
|---|---|---|---|
| "An error has occurred. Please try again later" | §Voice — apologetic + corporate + "try again later"; rules 1, 2 | Critical | "Could not save — the connection dropped" |
```

Severity ladder:
- **Critical** — violates one of the four "We are NOT" axes (anxious/apologetic/corporate/playful).
- **Brand-rule** — uses a banned phrase (sorry / please / successfully / try again later / are you sure / exclamation / emoji).
- **Polish** — could be tighter, but not a violation.

Order rows: Critical first, then Brand-rule, then Polish. End with a one-line summary: "N strings reviewed: X critical, Y brand-rule, Z polish."

---

## 8 · Tone calibration — when in doubt

Run a draft through these four questions. Any "no" → rewrite.

1. **Could a Linear / Notion / Things product ship this exact line?** (No → too playful or too corporate.)
2. **Does this apologize for something we did not actually break?** (Yes → cut the apology.)
3. **Could I say this out loud to a recruiter sitting next to me without sounding strange?** (No → too formal.)
4. **Does this respect that the recruiter is busy and competent?** (No → rewrite.)

These four questions are the most reliable internal check when none of the codified rules quite fit the situation.

---

## 9 · Cross-skill delegation

| Boundary | Hand off |
|---|---|
| Visual / layout / color question on the same screen | `/laba-design-system` (audit) or `/laba-brand-restyle` (apply) |
| User asks to restyle a whole codebase | `/laba-brand-restyle` |
| User asks for Ukrainian or other localization | Refuse (English-only per §Language); offer the EN equivalent |
| User asks for marketing-site voice (not product UI) | Note that the marketing voice is not yet defined; produce the strict product-voice version and flag |

Do not call other skills automatically. The user invokes them; you only point.

---

## 10 · Failure modes — refuse-and-explain

1. **Stale quickref.** If `brand-book-quickref.md` frontmatter is on a version below the canonical book → refuse: "Voice references out of lockstep with Brand Book v1.X — re-sync before using this skill."
2. **Ukrainian copy request for product UI.** Refuse: "LABA products are English-only per Brand Book §Language. Here is the EN microcopy." Then deliver the EN version.
3. **Asked to add emoji to product UI.** Refuse: "No emoji in product microcopy per §Voice. If you mean marketing copy, that's a separate brand decision not yet made — I'll produce the product-strict version."
4. **Asked to write voice violations as a joke.** Politely refuse — the cost of one shipped violation is bigger than the cost of saying no here.

---

## 11 · Discoverability — when to volunteer this skill

Trigger this skill (even without explicit `/laba-ux-copy` invocation) when the user:
- Asks "what should this button say?" / "what should I name this CTA?"
- Pastes a string and asks "is this OK?" / "fix this".
- Writes a draft of an error message, empty state, or confirmation dialog.
- Mentions copy, microcopy, voice, tone, wording, label, eyebrow.

Do not trigger when the user is asking about:
- Visual styling (size, color, position) — that's `/laba-design-system`.
- Whole-project rebrand — `/laba-brand-restyle`.
- General content writing (blog post, README, marketing email) — out of scope.
