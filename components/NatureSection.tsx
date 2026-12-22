import Image from "next/image";
import { imageAssets } from "@/lib/images";

export function NatureSection() {
  return (
    <section
      id="location"
      aria-labelledby="location-title"
      className="scroll-mt-24 bg-ink px-5 py-20 text-white sm:px-8 sm:py-28"
    >
      <div className="mx-auto max-w-[1320px]">
        <div className="grid gap-12 lg:grid-cols-[1fr_0.9fr] lg:items-center">
          <div className="relative min-h-[420px] overflow-hidden rounded-[16px]">
            <Image
              src={imageAssets.hero.path}
              alt="Forest and mountain landscape with a river"
              fill
              sizes="(max-width: 1024px) 100vw, 55vw"
              className="object-cover"
              style={{ objectPosition: imageAssets.hero.position }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/65 via-transparent to-transparent" />
          </div>

          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-gold">
              Waterfall & natural surroundings
            </p>
            <h2
              id="location-title"
              className="mt-5 font-serif text-4xl leading-[1.05] text-white sm:text-6xl"
            >
              Nature is central to the lodge story.
            </h2>
            <p className="mt-6 text-base leading-8 text-white/70">
              The existing lodge website describes a waterfall setting, gardens and natural
              surroundings. These details remain provisional until the owner confirms them.
            </p>

            <dl className="mt-8 grid gap-5 text-sm">
              <div>
                <dt className="text-white/55">Location text</dt>
                <dd className="mt-1 font-semibold text-white">
                  Chuka, Tharaka Nithi, Kenya
                </dd>
              </div>
              <div>
                <dt className="text-white/55">Route</dt>
                <dd className="mt-1 font-semibold text-white">
                  Giampampo, approximately 2 km past Chuka University on the Nairobi–Meru Highway
                </dd>
              </div>
              <div>
                <dt className="text-white/55">Natural identity</dt>
                <dd className="mt-1 font-semibold text-white">
                  Tungu Falls / waterfall setting — owner confirmation required
                </dd>
              </div>
              <div>
                <dt className="text-white/55">Gardens & nearby attractions</dt>
                <dd className="mt-1 font-semibold text-white">
                  Pending owner confirmation
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
