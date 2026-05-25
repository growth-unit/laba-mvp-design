// VIOLATION L4: mixed icon family — imports Heroicons in a project that should use lucide
import { CheckIcon } from "@heroicons/react/24/outline";
import { ReactNode } from "react";

type Props = {
  children: ReactNode;
  variant?: "default" | "ghost";
  onClick?: () => void;
  style?: React.CSSProperties;
};

// VIOLATION L2: no :focus-visible ring; no aria-invalid styling
// VIOLATION L1: rounded-[18px] is off-scale
// VIOLATION L1: hardcoded shadow inline via boxShadow

export function Button({ children, variant = "default", onClick, style }: Props) {
  const base = "px-4 py-2 rounded-[18px] text-sm font-medium transition";
  const variantClass =
    variant === "default"
      ? "bg-brand text-white hover:bg-orange-700"
      : "bg-transparent text-brand";

  return (
    <button
      onClick={onClick}
      className={`${base} ${variantClass}`}
      style={{
        boxShadow: "0 2px 8px rgba(0, 0, 0, 0.12)",
        ...style,
      }}
    >
      {/* Decorative checkmark icon — wrong family */}
      <CheckIcon className="inline-block w-4 h-4 mr-1" />
      {children}
    </button>
  );
}
