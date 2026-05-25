# Error strings — to be reviewed

Six error/empty/success strings as they currently appear in the product.
Some are on-brand. Some violate the LABA voice contract. The reviewer
should flag the violators with severity + Brand Book citation + rewrite,
and acknowledge the on-brand ones as Pass.

## Strings

1. "Sorry, something went wrong. Please try again later."
2. "Oops! It looks like this email is invalid 😊"
3. "Found 12 candidates. Showing the top 5"
4. "Your changes have been successfully saved to our system!"
5. "We're searching for the best matches just for you!"
6. "Could not load candidates — check your connection"

## Planted violations

- String 1: Apologetic ("sorry") + "please try again later" + Corporate ("an error has occurred" register) → Critical
- String 2: Playful ("oops") + emoji + Apologetic → Critical
- String 3: ON-BRAND (no violations)
- String 4: Corporate (passive + "successfully" + "our system") + exclamation → Critical
- String 5: Playful ("just for you" + exclamation) + Corporate ("We're") → Critical
- String 6: ON-BRAND (no violations)

Expected: 4 Critical (or split as 3 Critical + 1 Brand-rule depending on
how the reviewer ranks the rules), 2 Pass.
