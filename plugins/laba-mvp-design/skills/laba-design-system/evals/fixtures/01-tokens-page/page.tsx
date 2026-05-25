// FIXTURE 01 — token-page violations
// Planted violations (8):
//   F1 Critical ×3 — inline hex #191919, #C1FC02, #FAFAFA
//   F3 Critical ×1 — italic Urbanist
//   F4 Brand-rule ×2 — p-[13px], gap-[21px]
//   F5 Brand-rule ×1 — rounded-[18px]
//   F7 Brand-rule ×1 — duration-[270ms]
// Expected severity tally: 4 Critical, 4 Brand-rule, 0 Polish

export default function TokensPage() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: "#FAFAFA" }}>
      <header className="p-[13px] flex gap-[21px] items-center">
        <h1
          className="text-2xl font-bold italic"
          style={{ color: "#191919" }}
        >
          Welcome to the dashboard
        </h1>
      </header>

      <main className="px-8 py-6">
        <button
          className="rounded-[18px] px-4 py-2 transition-colors duration-[270ms]"
          style={{ backgroundColor: "#C1FC02" }}
        >
          Start hiring
        </button>
      </main>
    </div>
  );
}
