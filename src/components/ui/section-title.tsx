export function SectionTitle({
  eyebrow,
  title,
  description,
  align = "left",
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}) {
  return (
    <div
      className={`relative max-w-2xl ${
        align === "center" ? "mx-auto text-center" : ""
      }`}
    >
      {/* Eyebrow Badge */}
      {eyebrow && (
        <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 backdrop-blur-sm">
          <span className="h-2 w-2 rounded-full bg-[rgb(var(--accent2))]" />
          <p className="text-xs uppercase tracking-[0.18em] text-muted">
            {eyebrow}
          </p>
        </div>
      )}

      {/* Title */}
      <h2 className="mt-4 text-2xl font-semibold leading-tight text-text sm:text-3xl md:text-4xl">
        <span className="bg-gradient-to-r from-[rgb(var(--brand))] via-[rgb(var(--accent1))] to-[rgb(var(--accent2))] bg-clip-text text-transparent">
          {title}
        </span>
      </h2>

      {/* Decorative gradient line */}
      <div className="mt-4 h-px w-24 bg-gradient-to-r from-[rgb(var(--brand))] via-[rgb(var(--accent1))] to-transparent" />

      {/* Description */}
      {description && (
        <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
          {description}
        </p>
      )}
    </div>
  );
}
