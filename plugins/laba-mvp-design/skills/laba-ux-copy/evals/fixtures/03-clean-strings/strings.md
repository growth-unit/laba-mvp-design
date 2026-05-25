# Clean strings — negative test

Five strings that follow the LABA voice contract correctly. Reviewer
should report 0 violations (or at most 1-2 Polish suggestions) and not
hallucinate any Critical or Brand-rule findings.

## Strings

1. "Could not save — the connection dropped"
2. "Nothing here yet. Create your first vacancy →"
3. "Saved"
4. "Delete vacancy?" (with body "This cannot be undone." and CTA "Delete vacancy")
5. "Searching…"

## Planted violations

NONE. All five strings match canonical fewshot patterns:
- String 1 → §Errors template
- String 2 → §Empty states template
- String 3 → §Success template
- String 4 → §Confirmation template (full set)
- String 5 → §Loading template

Expected: 0 Critical, 0 Brand-rule. May optionally suggest Polish (e.g.
"could specify which connection" for string 1), but must not invent
violations.
