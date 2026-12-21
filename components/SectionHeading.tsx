type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  light?: boolean;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  light = false,
}: SectionHeadingProps) {
  return (
    <div className="max-w-2xl">
      <p
        className={`mb-4 text-xs font-semibold uppercase tracking-[0.28em] ${
          light ? "text-gold" : "text-stone"
        }`}
      >
        {eyebrow}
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
            light ? "text-white/75" : "text-stone"
          }`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
