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
  const alignment = align === "center" ? "section-heading--center" : "";

  return (
    <div className={`section-heading ${alignment}`.trim()}>
      <p className="eyebrow" data-reveal>
        {eyebrow}
      </p>
      <h2 data-reveal style={{ transitionDelay: "90ms" }}>
        {title}
      </h2>
      <p data-reveal style={{ transitionDelay: "170ms" }}>
        {description}
      </p>
    </div>
  );
}
