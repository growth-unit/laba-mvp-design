// sample-mvp homepage — synthetic test target with planted brand violations.

import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";

// VIOLATION L3: component-level tenant-accent branching (should be data-tenant-accent cascade)
function TenantButton({ tenant }: { tenant: string }) {
  if (tenant === "edu") {
    return <Button style={{ background: "#9DD3F1" }}>Continue</Button>;
  }
  return <Button style={{ background: "#C1FC02" }}>Continue</Button>;
}

export default function HomePage() {
  return (
    <main className="min-h-screen">
      {/* VIOLATION L1: inline hex in TSX */}
      <header style={{ background: "#191919", color: "#FF6600", padding: "13px" }}>
        {/* VIOLATION L1: italic Urbanist (or whatever-the-font-is — italic in general) */}
        <h1 className="text-3xl font-bold italic">Sample MVP</h1>
        {/* VIOLATION L1: magic spacing (mt-[18px]) */}
        <p className="mt-[18px] text-sm">A tiny prototype to test the LABA restyle skill.</p>
      </header>

      <section className="p-6">
        <h2 className="text-2xl font-bold mb-4">Quick actions</h2>
        <div className="flex gap-[21px]">
          {/* VIOLATION L1: magic gap-[21px] above */}
          <TenantButton tenant="edu" />
          <TenantButton tenant="hiring" />
        </div>

        {/* VIOLATION L4: Unicode glyphs as UI affordance */}
        <div className="mt-8 flex items-center gap-2">
          <span style={{ color: "#16A34A" }}>✓</span>
          <span>Task saved</span>
        </div>
        <button className="mt-2 text-sm">✕ Dismiss</button>

        <Dialog>
          <p>Sample dialog content</p>
        </Dialog>
      </section>
    </main>
  );
}
