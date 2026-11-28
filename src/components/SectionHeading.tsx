type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description: string;
  align?: "left" | "center";
  inverted?: boolean;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  inverted = false,
}: SectionHeadingProps) {
  const centered = align === "center";

  return (
    <div
      className={`mb-8 max-w-[44rem] max-[780px]:mb-6 ${centered ? "mx-auto text-center" : ""}`.trim()}
    >
      {/* Eyebrow — line grows in on reveal */}
      <p
        className="inline-flex items-center gap-3 text-[0.68rem] font-bold tracking-[0.18em] uppercase"
        style={{ color: "var(--accent-dark)" }}
        data-reveal="fade"
      >
        <span
          className="eyebrow-line shrink-0"
          style={{ display: "inline-block", height: "1px", background: "currentColor", width: "1.5rem" }}
        />
        {eyebrow}
      </p>

      {/* Heading */}
      <h2
        className="mt-3 text-balance font-display text-[clamp(1.65rem,2.6vw,2.35rem)] font-semibold leading-[1.15] tracking-[-0.02em]"
        style={{ color: inverted ? "var(--cream)" : "var(--forest-deep)" }}
        data-reveal
      >
        {title}
      </h2>

      {/* Description */}
      <p
        className={`mt-3 max-w-[38rem] text-[0.92rem] leading-[1.7] ${centered ? "mx-auto" : ""}`.trim()}
        style={{
          color: inverted ? "rgba(255,251,230,0.8)" : "var(--text-soft)",
          transitionDelay: "120ms",
        }}
        data-reveal="fade"
      >
        {description}
      </p>
    </div>
  );
}
