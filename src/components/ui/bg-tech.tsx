export function BgTech() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* glow */}
      <div className="absolute -top-24 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-brand/20 blur-3xl" />
      <div className="absolute top-40 right-[-120px] h-[420px] w-[420px] rounded-full bg-indigo-500/15 blur-3xl" />

      {/* grid */}
      <div
        className="absolute inset-0 opacity-[0.18]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(148,163,184,0.10) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.10) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
          maskImage:
            "radial-gradient(ellipse at top, black 40%, transparent 70%)",
          WebkitMaskImage:
            "radial-gradient(ellipse at top, black 40%, transparent 70%)",
        }}
      />

      {/* vignette */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-bg/30 to-bg" />
    </div>
  );
}
