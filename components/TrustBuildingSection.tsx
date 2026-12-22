import { SectionHeading } from "@/components/SectionHeading";

const trustItems = [
  {
    eyebrow: "Guest testimonials",
    title: "Approved guest words",
    description:
      "A testimonial section is prepared for genuine, owner-approved reviews. No review or rating is displayed until confirmed.",
  },
  {
    eyebrow: "Video tour",
    title: "A verified lodge tour",
    description:
      "A privacy-enhanced video-tour component is prepared for a verified, owner-approved lodge video.",
  },
  {
    eyebrow: "Offers & packages",
    title: "Current lodge offers",
    description:
      "Offers and packages will appear here only after rates, inclusions and availability are confirmed.",
  },
];

export function TrustBuildingSection() {
  return (
    <section
      id="trust"
      aria-labelledby="trust-title"
      className="scroll-mt-24 bg-cream px-5 py-20 sm:px-8 sm:py-28"
    >
      <div className="mx-auto max-w-[1320px]">
        <div id="trust-title">
          <SectionHeading
            eyebrow="Trust & planning"
            title="Prepare to discover the lodge."
            description="These sections are ready for genuine reviews, a verified video tour and owner-confirmed offers."
            centered
          />
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {trustItems.map((item) => (
            <article
              key={item.eyebrow}
              className="rounded-[16px] border border-ink/10 bg-white p-7"
            >
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-gold">
                {item.eyebrow}
              </p>
              <h3 className="mt-4 font-serif text-2xl text-ink">{item.title}</h3>
              <p className="mt-4 text-sm leading-6 text-stone">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
