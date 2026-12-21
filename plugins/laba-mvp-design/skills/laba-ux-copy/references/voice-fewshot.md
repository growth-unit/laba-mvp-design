---
title: "Voice fewshot — canonical DO/DON'T table"
brand-book-version: "1.6"
synced: 2026-05-25
---

# Voice fewshot

Two tables. **DO** rows are the gold standard — match the exact register. **DON'T** rows are the anti-patterns the Brand Book §Voice explicitly forbids. Never produce a DON'T form, even ironically.

If you can find a context in the DO table, copy the structure verbatim and adapt the noun. If you find yourself reaching for a DON'T pattern, stop and re-read the four-axis contract in SKILL.md §2.

---

## ✓ DO — write like this

| Context | Copy | Why this works |
|---|---|---|
| Error — external service failure | "Email did not arrive — the address does not exist" | Direct (what broke) + Precise (which address) + no apology |
| Error — connection issue | "Could not load candidates — check your connection" | Direct + tells user what to do |
| Error — third-party data missing | "LinkedIn profile is private — the URL works but no data is returned" | Precise (distinguishes URL fail from data fail) |
| Result count + truncation | "Found 47 candidates. Showing the top 10" | Direct (count first) + Precise (truncation explicit) |
| Empty — first run | "Nothing here yet. Create your first vacancy →" | Calm + Friendly (CTA leads forward) |
| Empty — filtered out | "No candidates match this filter. Clear filters →" | Precise (why empty) + Direct (escape hatch) |
| Empty — channel | "No messages. Start a conversation from a candidate profile →" | Precise (where to start) |
| Save in progress | "Saving…" | Direct (1 word + ellipsis = present continuous) |
| Save complete | "Saved" | One word is enough |
| Send complete | "Sent" / "Invite sent" | One word if context is obvious; two if not |
| Confirm destructive — title | "Delete vacancy?" | Direct question, no "Are you sure" |
| Confirm destructive — body | "This cannot be undone." | One sentence, what the user loses |
| Confirm destructive — CTA | "Delete vacancy" | Names the action, not "OK" |
| Confirm — reject candidate body | "They will receive the rejection email." | Precise (what happens) |
| Loading | "Saving…" / "Sending…" / "Searching…" | Present continuous + ellipsis, no flourish |
| Eyebrow | "PIPELINE" / "TEAM" / "ACTIVITY" / "STATUS" | UPPERCASE, no article, no sentence |
| CTA — primary action | "Create vacancy" / "Send invite" / "Save changes" | Verb + noun, never "OK" |
| CTA — secondary | "Cancel" / "Back" / "Skip" | One word, direct |
| Onboarding step | "Connect your inbox to start receiving applications" | Direct (what + why) |
| Tooltip — explanatory | "Filters apply to all open vacancies" | One sentence, Precise |
| Form validation | "Email is required" / "Use a work email" | Direct, no "please" |
| Permission denied | "You need admin access to delete this vacancy" | Precise (which permission) + Direct |
| Out-of-date version | "A new version is available. Refresh to load it →" | Direct + actionable arrow |

---

## ✗ DON'T — never produce this

| Anti-pattern | What's wrong | The fix |
|---|---|---|
| "An error has occurred. Please try again later" | Apologetic + Corporate + "try again later" tells nothing | "Could not load — connection dropped" |
| "We're searching for the best candidates just for you!" | Playful (exclamation + "just for you") + Corporate ("we're") | "Searching…" |
| "Oops! It's a bit empty here 😊" | Playful + emoji + Apologetic | "Nothing here yet. Create your first vacancy →" |
| "Your data has been successfully saved to our system" | Corporate (passive + "successfully" + "our system") | "Saved" |
| "Are you sure you want to perform this operation?" | Anxious + Corporate ("perform this operation") | "Delete vacancy?" + body "This cannot be undone." |
| "Sorry, something went wrong" | Apologetic | "Could not save — the connection dropped" |
| "Please wait while we process your request" | Apologetic ("please") + Corporate ("we") | "Processing…" |
| "Click here to continue" | Lazy ("here" → where?) + low-info | "Continue → " or "Save and continue" |
| "Yay! You did it!" | Playful + exclamation | "Done" |
| "Are you sure? This action is irreversible." | Anxious ("are you sure") + Corporate ("irreversible" instead of "cannot be undone") | "Delete vacancy?" + body "This cannot be undone." |
| "Successfully completed!" | Corporate + exclamation + redundant ("completed" = success) | "Done" |
| "We apologize for the inconvenience" | Apologetic + Corporate | Cut entirely; explain what broke and what to do |
| "Please be patient" | Apologetic + Anxious | "Loading…" |
| "OK" as a CTA | Doesn't name the action | "Save changes" / "Delete vacancy" / specific verb+noun |
| "Confirm" as a CTA | Same as above | The specific verb |
| "Submit" as a CTA on a form | Generic; the user already knows what the form does | "Send invite" / "Create vacancy" / specific |
| "Are you sure you want to delete this?" | Anxious | "Delete vacancy?" |
| "Email is required to continue!" | Exclamation | "Email is required" |
| "Welcome back!" on every login | Exclamation + redundant | Remove the toast, or "Welcome back" (no !) |

---

## Why these specific words are banned

A short explanation per banned word — useful when you need to convince yourself (or the user) why the rewrite matters:

- **"sorry"** — implies fault. If we broke something, we owe a real apology offline. If we didn't, a sorry is performative and Apologetic.
- **"please"** — too formal in microcopy. It reads as Corporate / customer-service register, not as a tool talking to a competent user.
- **"successfully"** — every "successfully" is redundant. "Saved" already implies success. "Successfully saved" is Corporate filler.
- **"try again later"** — gives the user nothing. They can't act on "later." Always replace with what went wrong + what they can do now.
- **"Are you sure"** — Anxious. The destructive action speaks for itself. Use a direct question: "Delete vacancy?"
- **emoji** — Playful (and noisy at small sizes). Marketing may eventually use them; product does not in v1.
- **exclamation marks** — Playful. Reserve for truly extreme cases (which in practice means: never in product microcopy).
- **"We …"** — Corporate first-person plural. The product is the actor — write the actor as elided ("Searching…") or as the user ("Found 47 candidates"). Not as "we."

---

## The four-axis test — applied to a draft

When you have a draft, run it through this:

1. **Direct?** Could you cut a word and still be understood? If yes, cut it.
2. **Calm?** Does it use exclamation, all-caps shouting, or alarming phrasing where there's no actual emergency?
3. **Precise?** Does the user know *what* happened or *what to do*? Or is it vague ("something went wrong")?
4. **Friendly?** Does it respect the user's time and competence, or treat them like they might break something?

A draft that scores positive on all four is shippable. A draft that fails one of them needs a rewrite, not a polish.
