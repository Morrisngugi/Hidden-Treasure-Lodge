type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  centered?: boolean;
  light?: boolean;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  centered = false,
  light = false,
}: SectionHeadingProps) {
  return (
    <div className={`${centered ? "mx-auto text-center" : ""} max-w-3xl`}>
      <p
        className={`mb-5 inline-flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.28em] ${
          light ? "text-goldOnDark" : "text-goldContrast"
        }`}
      >
        <span className="h-[2px] w-5 bg-gold" aria-hidden="true" />
        {eyebrow}
        <span className="h-[2px] w-5 bg-gold" aria-hidden="true" />
      </p>
      <h2
        className={`font-serif text-4xl leading-[1.05] sm:text-5xl ${
          light ? "text-white" : "text-ink"
        }`}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={`mt-5 text-base leading-7 sm:text-lg ${
            light ? "text-white/70" : "text-stone"
          }`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
