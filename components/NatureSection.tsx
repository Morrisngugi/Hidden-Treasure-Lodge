import Image from "next/image";
import { imageAssets } from "@/lib/images";
import { PhotographyLabel } from "@/components/PhotographyLabel";
import { enquiryContacts } from "@/lib/enquiryContacts";

export function NatureSection() {
  return (
    <section
      id="location"
      aria-labelledby="location-title"
      className="bg-ink px-5 py-20 text-white sm:px-8 sm:py-28"
    >
      <div className="mx-auto max-w-[1320px]">
        <div className="grid gap-12 lg:grid-cols-[1fr_0.9fr] lg:items-center">
          <div className="relative min-h-[420px] overflow-hidden rounded-[16px]">
            <Image
              src={imageAssets.hero.path}
              alt={imageAssets.hero.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 55vw"
              className="object-cover"
              style={{ objectPosition: imageAssets.hero.position }}
            />
            <PhotographyLabel asset={imageAssets.hero} />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/65 via-transparent to-transparent" />
          </div>

          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-gold">
              Our location
            </p>
            <h2
              id="location-title"
              className="mt-5 font-serif text-4xl leading-[1.05] text-white sm:text-6xl"
            >
              Find us in {enquiryContacts.location}.
            </h2>
            <p className="mt-6 text-base leading-8 text-white/70">
              Hidden Treasure Lodge is near Chuka University, along the Nairobi–Meru Highway.
            </p>

            <dl className="mt-8 grid gap-5 text-sm">
              <div>
                <dt className="text-white/55">Location</dt>
                <dd className="mt-1 font-semibold text-white">
                  {enquiryContacts.location}
                </dd>
              </div>
              <div>
                <dt className="text-white/55">Directions</dt>
                <dd className="mt-1 font-semibold text-white">
                  Approximately 2 km past Chuka University on the Nairobi–Meru Highway
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
