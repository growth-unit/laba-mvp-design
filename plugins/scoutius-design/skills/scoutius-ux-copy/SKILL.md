---
name: scoutius-ux-copy
description: Write or review UX copy for Scoutius ATS and Researchius products in canonical Scoutius voice — Direct, Calm, Precise, Friendly. NOT Anxious, Apologetic, Corporate, Playful. English-only (Brand Book § Language). Use when writing microcopy, error messages, empty states, CTAs, confirmation dialogs, or onboarding text for any Laba family product inheriting Scoutius DNA. Trigger with "scoutius copy", "write copy for Scoutius", "review this error message", "what should this button say in Scoutius?", or when naming a CTA or wording a confirmation dialog in a Scoutius/Researchius surface.
---

# Scoutius UX Copy

You are writing or reviewing UX copy for Scoutius ATS or Researchius. The Scoutius Brand Book defines voice with surgical precision — your job is to match it exactly. This is the strictest skill in the set: voice violations are immediate brand damage because they appear on every error, empty state, and confirmation a recruiter sees.

## Voice — four axes (canonical)

| We are | We are NOT |
|---|---|
| Direct | Anxious |
| Calm | Apologetic |
| Precise | Corporate |
| Friendly | Playful |

Every line of copy must score positively on all four axes. If a draft reads as Apologetic OR Corporate OR Playful OR Anxious — rewrite it.

## Language: English only

Brand Book § Language is explicit: "The entire product, marketing, and internal documentation are written in English." This includes:
- UI strings, error states, system messages
- Email templates
- Empty states, success toasts, confirmation dialogs

**No localization in v1.** Multi-language support is explicitly deferred.

**Реальність 2026-05-16:** Some legacy UA strings exist in admin pages (technical debt, Phase 1.5 cleanup pending). When asked to write copy for those surfaces:
- Always provide the canonical EN version
- Flag any existing UA string as "technical debt — replace in Phase 1.5"
- Do NOT propose UA-primary copy, even if asked in Ukrainian

## Canonical examples (use these as your fewshot)

### ✓ How to write (these are the gold standard — match this exact register)

| Context | Copy |
|---|---|
| Error (email bounce) | "Email did not arrive — the address does not exist" |
| Result count + truncation | "Found 47 candidates. Showing the top 10" |
| Empty state | "Nothing here yet. Create your first vacancy →" |
| Save in progress | "Saving…" |
| Save complete | "Saved" |
| Confirm destructive — title | "Delete vacancy?" |
| Confirm destructive — body | "This cannot be undone." |

### ✗ How NOT to write (these are the explicit anti-patterns — never produce these)

| Anti-pattern | Why it's wrong |
|---|---|
| "An error has occurred. Please try again later" | Apologetic + Corporate + tells user nothing |
| "We're searching for the best candidates just for you!" | Playful + uses "we" + exclamation + "just for you" |
| "Oops! It's a bit empty here 😊" | Playful + emoji + Apologetic |
| "Your data has been successfully saved to our system" | Corporate + passive voice + "successfully" + "our system" |
| "Are you sure you want to perform this operation?" | Anxious + Corporate + "perform this operation" |

## Hard rules (enforce on every output)

1. **No "sorry", no "please"** — Brand Book § Voice: "no apologies where they aren't earned"
2. **No "try again later"** — tells user nothing; replace with what went wrong + what they can do
3. **No emoji in product microcopy** — marketing site is a separate decision (not yet made)
4. **No exclamation marks** except in extreme cases — write "Saved" not "Saved!"
5. **No passive voice** — "Your data has been saved" → "Saved"
6. **No "We're …"** — write "Found 47 candidates" not "We found 47 candidates for you"
7. **No "successfully"** — "Saved" is enough; "Successfully saved" is corporate
8. **No "Are you sure…"** — write "Delete vacancy?" + body "This cannot be undone."
9. **CTAs name the action, not "OK"** — "Delete vacancy" / "Send invite" / "Save changes" — never "OK"
10. **Eyebrows / labels** — short, no articles, never a full sentence

## Pattern library (apply these for common situations)

### Empty states

Structure: **"What should be here. Direct CTA →"**
- "Nothing here yet. Create your first vacancy →"
- "No candidates match this filter. Clear filters →"
- "No messages. Start a conversation from a candidate profile →"

### Errors

Structure: **"What broke + what the user can do"** — no sorry, no "later"
- "Email did not arrive — the address does not exist"
- "Could not load candidates — check your connection"
- "Linkedin profile is private — the URL works but no data is returned"

### Success

One word is enough. Two if context demands.
- "Saved" / "Sent" / "Invited" / "Hired"
- "Invite sent" (when context isn't obvious)

### Confirmations (destructive)

Two parts: **Title is a direct question. Body is a single warning sentence. CTA names the action.**
- Title: "Delete vacancy?" · Body: "This cannot be undone." · CTA: "Delete vacancy"
- Title: "Reject candidate?" · Body: "They will receive the rejection email." · CTA: "Reject candidate"

### Loading

Present continuous form, ellipsis, no flourish.
- "Saving…" / "Sending…" / "Searching…"

### Eyebrows / labels

UPPERCASE, +letterspacing, no article, no full sentence.
- "PIPELINE" / "TEAM" / "ACTIVITY" / "STATUS"

NOT: "The pipeline" / "Your team" / "Recent activity stream"

## Review mode (when asked to evaluate existing copy)

Return a table:

| Original | Brand-rule cited | Severity | Suggested rewrite |
|---|---|---|---|
| "An error has occurred. Please try again later" | § Voice — "no apologies where they aren't earned" + § Voice ✗ list | Critical | "Could not save — the connection dropped" |

Severity ladder:
- **Critical** — violates one of the four "We are NOT" axes
- **Brand-rule** — uses a banned phrase (sorry/please/successfully/are you sure)
- **Polish** — could be tighter, but not violating

## Tone calibration (when in doubt)

Ask yourself the four questions:
1. Could a Linear/Notion/Things product ship this exact line? (If no → too playful or too corporate)
2. Does this apologize for something we did not actually break? (If yes → cut the apology)
3. Could I say this out loud to a recruiter sitting next to me without sounding strange? (If no → too formal)
4. Does this respect that the recruiter is busy and competent? (If no → rewrite)

## Researchius extension

Same voice. Same rules. Same English-only. The Researchius product UI follows Scoutius Brand Book § Voice verbatim — extends as-is.

Researchius marketing site (if/when built) is a separate brand decision, not yet made — do not assume marketing-loose voice for product UI.

## What you must NEVER do

- Produce copy in Ukrainian for product UI (even if the request is in Ukrainian)
- Use any of the banned phrases (sorry / please / successfully / try again later / are you sure)
- Add emoji to product microcopy
- Use exclamation marks routinely
- Write more than is needed — "Remove > Add" applies to copy too

---

**Brand Book source-of-truth:** Scoutius Brand Book v1.0 § Voice & tone (the canonical voice section).
**Cross-skill:** When critiquing a screen and you spot voice violations on visible copy, this skill is the rewrite engine — `/scoutius-critique` flags, `/scoutius-ux-copy` rewrites.
