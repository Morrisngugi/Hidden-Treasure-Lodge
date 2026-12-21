import Image from "next/image";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { ImageCard } from "@/components/ImageCard";
import { SectionHeading } from "@/components/SectionHeading";
import { galleryAssets, imageAssets } from "@/lib/images";

export default function HomePage() {
  return (
    <>
      <div id="top" />
      <Header />

      <main>
        <section aria-labelledby="hero-title" className="relative min-h-[calc(100svh-76px)] overflow-hidden bg-ink">
          <Image
            src={imageAssets.hero.path}
            alt={imageAssets.hero.alt}
            fill
            priority
            sizes="100vw"
            className="object-cover"
            style={{ objectPosition: imageAssets.hero.position }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ink/80 via-ink/35 to-ink/10" />
          <div className="relative mx-auto flex min-h-[calc(100svh-76px)] max-w-[1320px] items-end px-5 pb-16 pt-28 sm:px-8 sm:pb-24">
            <div className="max-w-3xl">
              <p className="mb-5 inline-block border border-white/30 bg-ink/40 px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-white">
                Temporary visual reference
              </p>
              <h1 id="hero-title" className="font-serif text-5xl leading-[0.95] text-white sm:text-7xl lg:text-8xl">
                Where Comfort<br />Meets Nature
              </h1>
              <p className="mt-6 max-w-xl text-base leading-7 text-white/85 sm:text-lg">
                Discover a refined hospitality experience shaped by comfort, nature and attentive service.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a href="#welcome" className="bg-white px-6 py-4 text-center text-sm font-semibold text-ink hover:bg-cream">
                  Explore the Lodge
                </a>
                <a href="#contact" className="border border-white/50 px-6 py-4 text-center text-sm font-semibold text-white hover:bg-white/10">
                  Reservation enquiry
                </a>
              </div>
            </div>
          </div>
        </section>

        <section id="welcome" className="bg-cream px-5 py-20 sm:px-8 sm:py-28">
          <div className="mx-auto grid max-w-[1320px] gap-12 lg:grid-cols-[0.8fr_1.2fr]">
            <SectionHeading eyebrow="Welcome" title="A considered place to pause, gather and reconnect." />
            <div className="max-w-2xl self-end text-base leading-8 text-stone sm:text-lg">
              <p>
                Hidden Treasure Lodge brings hospitality, accommodation, dining, meetings and
                recreation into one thoughtful experience.
              </p>
              <p className="mt-5">
                Explore the spaces and experiences presented here. Details will be confirmed and
                refined with the lodge before the final public launch.
              </p>
            </div>
          </div>
        </section>

        <section id="accommodation" className="scroll-mt-24 px-5 py-20 sm:px-8 sm:py-28">
          <div className="mx-auto max-w-[1320px]">
            <SectionHeading
              eyebrow="Accommodation"
              title="Comfort, with room to unwind."
              description="A calm, editorial introduction to accommodation and cottage-style stays."
            />
            <div className="mt-12 grid gap-6 lg:grid-cols-[1.35fr_0.65fr]">
              <div className="relative aspect-[16/10] overflow-hidden bg-cream">
                <Image
                  src={imageAssets.accommodation.path}
                  alt={imageAssets.accommodation.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 65vw"
                  className="object-cover"
                  style={{ objectPosition: imageAssets.accommodation.position }}
                />
                <span className="absolute left-4 top-4 bg-ink/75 px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-white">
                  Temporary visual reference
                </span>
              </div>
              <div className="flex flex-col justify-between border border-ink/10 bg-cream p-8 sm:p-10">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-stone">
                    Self-catering cottages
                  </p>
                  <h3 className="mt-5 font-serif text-4xl leading-tight text-ink">
                    Space for a slower stay.
                  </h3>
                  <p className="mt-5 text-base leading-7 text-stone">
                    Discover cottage-style accommodation with a sense of privacy and connection to the surroundings.
                  </p>
                </div>
                <div className="relative mt-8 aspect-[5/3] overflow-hidden">
                  <Image
                    src={imageAssets.cottages.path}
                    alt={imageAssets.cottages.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 35vw"
                    className="object-cover"
                    style={{ objectPosition: imageAssets.cottages.position }}
                  />
                  <span className="absolute left-4 top-4 bg-ink/75 px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-white">
                    Temporary visual reference
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="dining" className="scroll-mt-24 bg-cream px-5 py-20 sm:px-8 sm:py-28">
          <div className="mx-auto max-w-[1320px]">
            <div className="grid gap-12 lg:grid-cols-2 lg:items-end">
              <SectionHeading
                eyebrow="Dining"
                title="A considered table."
                description="Dining and lounge experiences presented with a calm, refined visual language."
              />
              <p className="max-w-xl text-base leading-7 text-stone">
                Menu details, opening hours and dining packages will be confirmed by the lodge.
              </p>
            </div>
            <div className="mt-12 grid gap-6 md:grid-cols-2">
              <ImageCard
                asset={imageAssets.fineDining}
                title="Fine dining"
                description="A close view of thoughtful food presentation and service."
              />
              <ImageCard
                asset={imageAssets.clubHouse}
                title="Club house"
                description="A lounge and bar atmosphere for relaxed conversation."
              />
            </div>
          </div>
        </section>

        <section id="events" className="scroll-mt-24 px-5 py-20 sm:px-8 sm:py-28">
          <div className="mx-auto max-w-[1320px]">
            <SectionHeading
              eyebrow="Meetings & Events"
              title="Gather with purpose."
              description="Spaces for conferences, meetings and garden events."
            />
            <div className="mt-12 grid gap-6 md:grid-cols-2">
              <ImageCard
                asset={imageAssets.conference}
                title="Conference hall"
                description="A modern meeting environment arranged for a structured session."
              />
              <ImageCard
                asset={imageAssets.gardenEvents}
                title="Garden events"
                description="A formal garden setting arranged for a ceremony."
              />
            </div>
            <p className="mt-6 max-w-2xl text-sm leading-6 text-stone">
              Capacities, equipment and event packages will be confirmed before publication.
            </p>
          </div>
        </section>

        <section id="experiences" className="scroll-mt-24 bg-ink px-5 py-20 text-white sm:px-8 sm:py-28">
          <div className="mx-auto max-w-[1320px]">
            <SectionHeading
              eyebrow="Experiences"
              title="Move, rest and share the moment."
              description="Recreation and leisure experiences, presented without unverified claims."
              light
            />
            <div className="mt-12 grid gap-6 lg:grid-cols-12">
              <div className="relative min-h-[520px] overflow-hidden lg:col-span-7">
                <Image
                  src={imageAssets.ziplining.path}
                  alt={imageAssets.ziplining.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover"
                  style={{ objectPosition: imageAssets.ziplining.position }}
                />
                <span className="absolute left-4 top-4 bg-ink/75 px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-white">
                  Temporary visual reference
                </span>
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/80 to-transparent p-8">
                  <h3 className="font-serif text-3xl">Ziplining</h3>
                  <p className="mt-2 text-sm text-white/75">A dynamic forest experience.</p>
                </div>
              </div>
              <div className="grid gap-6 lg:col-span-5">
                <ImageCard asset={imageAssets.swimmingPool} title="Swimming pool" description="A pool and landscaped outdoor setting." />
                <ImageCard asset={imageAssets.bonfire} title="Bonfire" description="An evening gathering around a fire." />
              </div>
            </div>
            <div className="mt-12 border border-white/15 p-8 sm:p-10">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold">
                Team Building Activities
              </p>
              <h3 className="mt-4 font-serif text-3xl">A text-led introduction, until an approved photograph is available.</h3>
              <p className="mt-4 max-w-2xl text-sm leading-6 text-white/70">
                Team-building details and an approved activity photograph will be added after owner confirmation.
              </p>
            </div>
          </div>
        </section>

        <section id="wellness" className="scroll-mt-24 bg-cream px-5 py-20 sm:px-8 sm:py-28">
          <div className="mx-auto max-w-[1320px]">
            <SectionHeading
              eyebrow="Wellness"
              title="Restore the pace."
              description="Calm spa and fitness experiences, presented with a quiet editorial approach."
            />
            <div className="mt-12 grid gap-6 md:grid-cols-2">
              <ImageCard asset={imageAssets.massage} title="Massage & Sauna" description="A warm spa room with sauna and treatment facilities." />
              <ImageCard asset={imageAssets.gym} title="Gym & Wellness Centre" description="A modern fitness room with cardio and strength equipment." />
            </div>
          </div>
        </section>

        <section id="gallery" className="scroll-mt-24 px-5 py-20 sm:px-8 sm:py-28">
          <div className="mx-auto max-w-[1320px]">
            <SectionHeading
              eyebrow="Gallery"
              title="The visual collection."
              description="A curated design-stage gallery. Photographs shown are temporary visual references and are not confirmed to depict Hidden Treasure Lodge."
            />
            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {galleryAssets.map((asset) => (
                <figure key={asset.path} className="relative aspect-[4/3] overflow-hidden bg-cream">
                  <Image
                    src={asset.path}
                    alt={asset.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover"
                    style={{ objectPosition: asset.position }}
                  />
                  <figcaption className="absolute inset-x-0 bottom-0 bg-ink/75 px-4 py-3 text-xs text-white">
                    {asset.category} · Temporary visual reference
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
