import { imageAssets } from "@/lib/images";
import { PhotographyLabel } from "@/components/PhotographyLabel";
import { ResponsiveImage } from "@/components/ResponsiveImage";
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
            <ResponsiveImage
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
              Find Your Way to Hidden Treasure.
            </h2>
            <p className="mt-6 text-base leading-8 text-white/70">
              Find Hidden Treasure Lodge on the Meru–Nairobi Highway in Giampampo, around 2 km
              past Chuka University.
            </p>

            <dl className="mt-8 grid gap-5 text-sm">
              <div>
                <dt className="text-white/55">Address</dt>
                <dd className="mt-1 font-semibold text-white">
                  {enquiryContacts.address}
                </dd>
              </div>
              <div>
                <dt className="text-white/55">Landmark</dt>
                <dd className="mt-1 font-semibold text-white">
                  {enquiryContacts.locationGuidance}
                </dd>
              </div>
            </dl>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={enquiryContacts.googleMapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Get directions to Hidden Treasure Lodge"
                className="inline-flex rounded-[8px] bg-gold px-5 py-3 text-sm font-bold text-ink transition hover:bg-white"
              >
                Get Directions
              </a>
              <a
                href={enquiryContacts.googleMapsLocationUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="View Hidden Treasure Lodge in Google Maps"
                className="inline-flex rounded-[8px] border border-white/30 px-5 py-3 text-sm font-bold text-white transition hover:border-gold hover:text-gold"
              >
                View lodge on Google Maps
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 overflow-hidden rounded-[16px] border border-white/10">
          <iframe
            src={enquiryContacts.googleMapsEmbedUrl}
            title="Map showing Hidden Treasure Lodge in Giampampo, Chuka"
            className="block h-[300px] w-full sm:h-[380px] lg:h-[420px]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  );
}
