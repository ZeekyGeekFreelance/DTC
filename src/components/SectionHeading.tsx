type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description: string;
  align?: "left" | "center";
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: SectionHeadingProps) {
  const centered = align === "center";

  return (
    <div
      className={`mb-[3.2rem] max-w-[48rem] max-[780px]:mb-[3rem] max-[560px]:mb-[2.6rem] max-[380px]:mb-[2.25rem] ${centered ? "mx-auto text-center" : ""}`.trim()}
    >
      <p
        className="inline-flex items-center gap-3 text-[0.72rem] font-extrabold tracking-[0.2em] text-[color:var(--accent)] uppercase before:h-px before:w-[1.85rem] before:bg-current before:content-['']"
        data-reveal
      >
        {eyebrow}
      </p>
      <h2
        className="mt-5 text-balance font-display text-[clamp(2.2rem,3.6vw,4.2rem)] leading-[0.98] tracking-[-0.03em] max-[780px]:mt-5 max-[780px]:text-[clamp(1.75rem,7vw,2.35rem)] max-[780px]:leading-[1.05]"
        data-reveal
        style={{ transitionDelay: "90ms" }}
      >
        {title}
      </h2>
      <p
        className={`mt-[1.4rem] max-w-[42rem] text-[0.99rem] leading-[1.82] text-[color:var(--text-soft)] max-[780px]:mt-[1.35rem] max-[780px]:leading-[1.78] ${centered ? "mx-auto" : ""}`.trim()}
        data-reveal
        style={{ transitionDelay: "170ms" }}
      >
        {description}
      </p>
    </div>
  );
}

