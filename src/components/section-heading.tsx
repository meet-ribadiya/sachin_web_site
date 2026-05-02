interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description: string;
  align?: "left" | "center";
  theme?: "light" | "dark";
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  theme = "light",
}: SectionHeadingProps) {
  const alignmentClassName = align === "center" ? "text-center items-center" : "text-left items-start";
  const titleClassName = theme === "dark" ? "text-brand-white" : "text-brand-blue";
  const descriptionClassName = theme === "dark" ? "text-brand-light-slate" : "text-brand-slate";
  const accentLineClassName =
    theme === "dark" ? "from-brand-gold via-brand-gold-light to-transparent" : "from-brand-gold via-brand-blue/35 to-transparent";
  const titleGradientClassName =
    theme === "dark"
      ? "from-brand-white via-brand-gold-light to-brand-gold"
      : "from-brand-blue via-brand-gold to-brand-blue-light";
  const headingBlockClassName = `flex max-w-3xl flex-col gap-4 ${alignmentClassName}`;
  const accentLine = (
    <span
      className={`h-[3px] w-20 rounded-full bg-gradient-to-r ${accentLineClassName}`}
      aria-hidden="true"
    />
  );

  return (
    <div className={headingBlockClassName}>
      <span className="inline-flex items-center gap-2 rounded-full border border-brand-gold/25 bg-brand-gold/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-brand-gold">
        <span className="h-1.5 w-1.5 rounded-full bg-brand-gold" />
        {eyebrow}
      </span>
      {accentLine}
      <h2
        className={`bg-gradient-to-r bg-clip-text text-3xl font-bold leading-tight tracking-[-0.03em] text-transparent sm:text-4xl md:text-5xl ${titleGradientClassName} ${titleClassName}`}
      >
        {title}
      </h2>
      <div className={`h-[2px] w-28 rounded-full bg-gradient-to-r ${titleGradientClassName} opacity-85`} aria-hidden="true" />
      <p className={`max-w-2xl text-sm leading-7 sm:text-base ${descriptionClassName}`}>
        {description}
      </p>
    </div>
  );
}
