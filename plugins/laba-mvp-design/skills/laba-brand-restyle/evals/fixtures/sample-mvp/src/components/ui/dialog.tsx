// VIOLATION L1: rounded-[22px] — off-scale radius
// VIOLATION L2: no :focus-visible; no close button with aria-label

import { ReactNode } from "react";

type Props = { children: ReactNode };

export function Dialog({ children }: Props) {
  return (
    <div
      className="mt-6 p-[22px] bg-white rounded-[22px]"
      style={{
        boxShadow: "0 12px 32px rgba(0,0,0,0.15)",
      }}
    >
      {/* VIOLATION L4: Unicode ✕ as close affordance */}
      <button className="float-right text-lg">✕</button>
      {children}
    </div>
  );
}
