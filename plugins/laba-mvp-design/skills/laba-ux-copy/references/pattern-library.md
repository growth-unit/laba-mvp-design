---
title: "Pattern library — per-situation copy templates"
brand-book-version: "1.7"
---

# Pattern library

Templates for the eight most-common UI microcopy contexts. Each pattern has:

1. A **structural template** — the shape the copy must take.
2. **Two or three canonical examples** — match the register exactly.
3. **What this pattern is NOT** — adjacent patterns to avoid confusing it with.

When the user asks for copy in one of these contexts, find the section, copy the template, fill in their noun. Don't improvise the structure.

---

## 1 · Empty states

**Structural template:** *What should be here. Direct CTA →*

The "→" is literal — an arrow character that signals "this is the next action," not pure decoration. Always pair the explanation with the action.

Examples:
- "Nothing here yet. Create your first vacancy →"
- "No candidates match this filter. Clear filters →"
- "No messages. Start a conversation from a candidate profile →"
- "No saved searches. Save your current filter to come back to it →"

**Not the same as:**
- A "loading" state (use the loading pattern).
- An error state ("couldn't load" is an error, not empty).
- A success state ("nothing left to do" can read as success — phrase it as such: "Inbox zero" not "No messages").

---

## 2 · Errors

**Structural template:** *What broke + what the user can do.*

Never just "what broke." The user needs a path forward. If there is genuinely no action, say so explicitly: "Try in a few minutes" is acceptable when the issue is server-side and ephemeral.

Examples:
- "Email did not arrive — the address does not exist"
- "Could not load candidates — check your connection"
- "LinkedIn profile is private — the URL works but no data is returned"
- "Could not save — refresh and try once more" *(use sparingly; only when the cause is truly opaque)*
- "Two-factor code expired — request a new one →"

**Not the same as:**
- A validation error on a field (those are inline, terser): "Email is required" / "Use a work email".
- A permission denial: "You need admin access to delete this vacancy" — phrase as a permission fact, not a failure.

**Never:**
- "Sorry, something went wrong" — Apologetic + Precise-fail.
- "An error has occurred. Please try again later" — Apologetic + Corporate + no path.
- "Oops!" — Playful.

---

## 3 · Success

**Structural template:** *One word. Two if context isn't obvious.*

The success state should feel light. The user already knows they clicked the button; the affordance is just confirmation.

Examples:
- "Saved"
- "Sent"
- "Invited"
- "Hired"
- "Invite sent" *(when context isn't obvious — e.g. a list view)*
- "Vacancy created" *(when the toast appears on a different page than where it was created)*

**Not the same as:**
- A confirmation dialog (which is *before* the action; success is *after*).

**Never:**
- "Successfully saved" — redundant Corporate filler.
- "Saved!" — exclamation.
- "Your data has been saved" — passive Corporate.

---

## 4 · Confirmations (destructive)

**Three parts. Always all three.**

| Part | Shape |
|---|---|
| **Title** | A direct question. Verb + noun + "?". "Delete vacancy?" |
| **Body** | One sentence. What the user loses. "This cannot be undone." |
| **CTA** | Names the action. Same verb as the title. "Delete vacancy" |

Examples:

| Action | Title | Body | CTA |
|---|---|---|---|
| Delete vacancy | "Delete vacancy?" | "This cannot be undone." | "Delete vacancy" |
| Reject candidate | "Reject candidate?" | "They will receive the rejection email." | "Reject candidate" |
| Archive workspace | "Archive workspace?" | "Members lose access until you restore it." | "Archive workspace" |
| Disconnect inbox | "Disconnect inbox?" | "Pending replies will not arrive." | "Disconnect" |
| Log out everywhere | "Log out of all devices?" | "You will need to sign in again on each." | "Log out everywhere" |

**Never:**
- "Are you sure you want to delete this?" — Anxious + the title is the question.
- "Confirm" / "Yes" / "OK" as CTA — name the action.

---

## 5 · Loading / in-progress

**Structural template:** *Present continuous + ellipsis. No flourish.*

Examples:
- "Saving…"
- "Sending…"
- "Searching…"
- "Loading…"
- "Uploading…"
- "Processing payment…" *(when context demands the specific action)*

**Never:**
- "Please wait" — Apologetic.
- "We're processing your request" — Corporate "we" + slow phrasing.
- "Just a moment…" — Playful.

---

## 6 · Eyebrows / section labels

**Structural template:** *Short noun, UPPERCASE, no article, no sentence, no punctuation.*

Examples:
- PIPELINE
- TEAM
- ACTIVITY
- STATUS
- INBOX
- VACANCIES
- CANDIDATES
- REPORTS

**Never:**
- "The pipeline" — article.
- "Your team" — possessive (feels Corporate addressing-the-user).
- "Recent activity stream" — full sentence.
- "Pipeline ✓" — emoji/glyph.

---

## 7 · CTAs (primary buttons)

**Structural template:** *Verb + noun. The verb names the action the click performs. The noun names the thing affected.*

Examples by surface:
- Create vacancy
- Send invite
- Save changes
- Publish vacancy
- Reject candidate
- Delete vacancy
- Connect inbox
- Add team member

Secondary actions can be a single word:
- Cancel
- Back
- Skip
- Next
- Done

**Never:**
- "OK" — doesn't name the action.
- "Confirm" — generic.
- "Submit" — too generic for a form that does a specific thing.
- "Continue" — only acceptable as a wizard step, not as a primary save action.
- "Click here" — lazy.

---

## 8 · Form validation (inline, per-field)

**Structural template:** *One short sentence stating the fact. No "please".*

Examples:
- "Email is required"
- "Use a work email"
- "Password must be at least 8 characters"
- "Phone number must include country code"
- "This vacancy title already exists"

**Never:**
- "Please enter your email" — "please" + tells nothing.
- "Email is required!" — exclamation.
- "Oops! Email looks invalid 😊" — Playful + emoji + Apologetic.

---

## Cross-pattern note

Several patterns share structural DNA: errors and validations both name a fact + a path; confirmations and destructive CTAs both name the action. The difference is *placement* (inline / toast / modal) and *severity*. When a request is ambiguous, ask which surface the copy lives on — the right pattern follows from that.

For anything genuinely outside these eight contexts, fall back to `voice-fewshot.md` and the four-axis check.
