// FIXTURE 03 — clean component (negative test)
// Planted violations: 0
// Everything below uses on-scale spacing, on-scale radii, token vars,
// lucide outline icons via lucide-react, has :focus-visible with shadow-focus,
// uses var(--accent) for accent (cascade-aware), no italic, no magic durations,
// no inline hex. Auditor should report 0 critical and 0 brand-rule.
// The Polish tier may legitimately report 0 too — though "could add aria-label
// for the icon-only sibling button" is fine if the auditor flags it.

import { ReactNode } from "react";
import { ArrowRight } from "lucide-react";

type Props = {
  title: string;
  description: string;
  ctaLabel: string;
  onCta: () => void;
  children?: ReactNode;
};

export function Card({ title, description, ctaLabel, onCta, children }: Props) {
  return (
    <article className="bg-surface-card border border-surface-rule rounded-2xl p-6 shadow-sm">
      <header className="flex items-start justify-between gap-4">
        <div className="space-y-2">
          <h3 className="text-xl font-semibold text-surface-ink">{title}</h3>
          <p className="text-sm text-surface-mute">{description}</p>
        </div>
      </header>

      {children && <div className="mt-4">{children}</div>}

      <footer className="mt-6">
        <button
          onClick={onCta}
          className="
            inline-flex items-center gap-2
            rounded-full px-4 py-2
            bg-accent text-accent-foreground
            transition-colors duration-standard ease-hover
            hover:opacity-90
            focus-visible:outline-none focus-visible:shadow-focus
          "
        >
          <span>{ctaLabel}</span>
          <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
        </button>
      </footer>
    </article>
  );
}
