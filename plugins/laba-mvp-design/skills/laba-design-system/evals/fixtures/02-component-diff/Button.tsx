// FIXTURE 02 — component-diff violations
// Planted violations (5):
//   D3 Critical ×1 — filled icon (fill="currentColor" on inline SVG; should be fill="none")
//   P1 Critical ×1 — missing :focus-visible (no focus ring)
//   X1 Critical ×1 — uses undocumented token var(--accent-soft) not in Brand Book quickref
//   F6 Brand-rule ×1 — inline boxShadow instead of shadow-* token
//   P2 Brand-rule ×1 — file ships TWO button shapes (rounded-full default + rounded-lg secondary)
// Expected severity tally: 3 Critical, 2 Brand-rule, 0 Polish

import { ReactNode } from "react";

type Props = {
  children: ReactNode;
  variant?: "default" | "secondary";
  onClick?: () => void;
};

export function Button({ children, variant = "default", onClick }: Props) {
  // P2: two button shapes — pill for default, rounded-rect for secondary
  const shape = variant === "default" ? "rounded-full" : "rounded-lg";

  return (
    <button
      onClick={onClick}
      // P1: no focus-visible. Hover only.
      className={`${shape} px-4 py-2 hover:opacity-90 bg-accent text-ink`}
      style={{
        // F6: inline shadow instead of var(--shadow-md) / shadow-md token
        boxShadow: "0 4px 12px rgba(0,0,0,0.06)",
        // X1: --accent-soft is not in the Brand Book — invented locally
        borderColor: "var(--accent-soft)",
      }}
    >
      {/* D3: filled icon — fill should be "none" with stroke="currentColor" */}
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M5 12l5 5L20 7" />
      </svg>
      <span className="ml-2">{children}</span>
    </button>
  );
}
