# sample-mvp — synthetic test target

Minimal Next.js + Tailwind v4 + shadcn project with deliberately planted brand violations across all four restyle layers. Used as the test fixture for the `laba-brand-restyle` skill.

## To run the skill against this fixture

```bash
# Copy somewhere writable
cp -R sample-mvp /tmp/sample-mvp-test
cd /tmp/sample-mvp-test

# Init it as a git repo (required by skill pre-flight)
git init -q && git add . && git -c user.email=test@local -c user.name=test commit -q -m "initial: sample MVP"

# Now invoke the skill from a Claude Code session and point it here.
```

## Planted violations (by layer)

- **Layer 1 (Foundations):** wrong typeface (Inter + Geist instead of Urbanist + JetBrains Mono); off-brand palette in globals.css; inline hex in page.tsx; italic in page.tsx; magic spacing (13px, 18px, 21px); off-scale radii (rounded-[18px], rounded-[22px]); inline shadows.
- **Layer 2 (Primitives):** missing `:focus-visible` ring on Button; close button without `aria-label`.
- **Layer 3 (Patterns):** component-level tenant-accent branching (TenantButton); missing `data-surface` on layout.
- **Layer 4 (Polish):** Heroicons import (mixed icon family); Unicode ✓ / ✕ as UI affordances; hardcoded chart accent hex; vertical chart grid; Recharts animation on initial render; preserveStartEnd ticks.

The fixture should produce ~14 violations on a clean audit. After a full restyle, that number should drop to 0.
