import Image from "next/image";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { ImageCard } from "@/components/ImageCard";
import { NatureSection } from "@/components/NatureSection";
import { AccommodationFacilities } from "@/components/AccommodationFacilities";
import { RoomCategoryCard } from "@/components/RoomCategoryCard";
import { SectionHeading } from "@/components/SectionHeading";
import { StayEnquiryForm } from "@/components/StayEnquiryForm";
import { TrustBuildingSection } from "@/components/TrustBuildingSection";
import { galleryAssets, imageAssets } from "@/lib/images";
import { roomCategories } from "@/lib/roomCategories";

export default function HomePage() {
  return (
    <>
      <div id="top" />
      <Header />

      <main>
        <section
          aria-labelledby="hero-title"
          className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-ink"
        >
          <Image
            src={imageAssets.homeHero.path}
            alt={imageAssets.homeHero.alt}
            fill
            priority
            sizes="100vw"
            className="object-cover"
            style={{ objectPosition: imageAssets.homeHero.position }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-ink/55 via-ink/25 to-ink/75" />
          <div className="relative z-10 mx-auto w-full max-w-[1060px] px-5 pb-16 pt-32 text-center sm:px-8">
            <h1
              id="hero-title"
              className="font-serif text-[clamp(3.2rem,8vw,7.5rem)] font-normal leading-[0.94] text-white"
            >
              Where Comfort
              <br />
              Meets Nature
            </h1>
            <p className="mx-auto mt-7 max-w-2xl text-base leading-7 text-white/90 sm:text-lg">
              A nature-led stay shaped by comfort, calm and thoughtful hospitality.
            </p>
            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <a
                href="#welcome"
                className="rounded-[10px] bg-gold px-8 py-4 text-xs font-bold uppercase tracking-[0.16em] text-ink transition hover:bg-white"
              >
                Explore the Lodge
              </a>
              <a
                href="#stay-enquiry"
                className="rounded-[10px] border-2 border-white/70 px-8 py-4 text-xs font-bold uppercase tracking-[0.16em] text-white transition hover:bg-white/15"
              >
                Book Your Stay
              </a>
            </div>
          </div>
        </section>

        <section id="welcome" className="bg-cream px-5 py-20 sm:px-8 sm:py-28">
          <div className="mx-auto grid max-w-[1320px] gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <div className="relative min-h-[440px] sm:min-h-[560px]">
              <div className="absolute left-0 top-0 h-[82%] w-[76%] overflow-hidden rounded-[18px] shadow-quiet">
                <Image
                  src={imageAssets.accommodation.path}
                  alt={imageAssets.accommodation.alt}
                  fill
                  sizes="(max-width: 1024px) 76vw, 48vw"
                  className="object-cover"
                />
              </div>
              <div className="absolute bottom-0 right-0 h-[48%] w-[42%] overflow-hidden rounded-[16px] border-[5px] border-cream shadow-quiet">
                <Image
                  src={imageAssets.cottages.path}
                  alt={imageAssets.cottages.alt}
                  fill
                  sizes="(max-width: 1024px) 42vw, 24vw"
                  className="object-cover"
                />
              </div>
              <div className="absolute bottom-5 left-5 rounded-[14px] bg-gold px-6 py-5 text-ink shadow-quiet">
                <strong className="block font-serif text-2xl">Comfort</strong>
                <span className="text-[10px] font-bold uppercase tracking-[0.18em]">At the heart of nature</span>
              </div>
            </div>

            <div className="max-w-xl">
              <p className="mb-5 text-[10px] font-bold uppercase tracking-[0.28em] text-gold">
                Welcome to Hidden Treasure Lodge
              </p>
              <h2 className="font-serif text-5xl leading-[1.05] text-ink sm:text-6xl">
                A considered place to pause, gather and reconnect.
              </h2>
              <p className="mt-7 text-base leading-8 text-stone">
                Hidden Treasure Lodge brings hospitality, accommodation, dining, meetings and
                recreation into one thoughtful experience.
              </p>
              <p className="mt-5 text-base leading-8 text-stone">
                Explore the spaces and experiences presented here. Details will be confirmed and
                refined with the lodge before the final public launch.
              </p>
              <a
                href="#accommodation"
                className="mt-8 inline-flex rounded-[10px] border-2 border-gold px-7 py-4 text-xs font-bold uppercase tracking-[0.16em] text-ink transition hover:bg-gold"
              >
                Discover accommodation
              </a>
            </div>
          </div>
        </section>

        <section id="accommodation" className="px-5 py-20 sm:px-8 sm:py-28">
          <div className="mx-auto max-w-[1320px]">
            <SectionHeading
              eyebrow="Accommodation"
              title="Comfort, with room to unwind."
              description="Compare cottages, Deluxe, Executive and Standard options. Rates and per-option capacities are owner-supplied; room details needing confirmation are noted with each option."
              centered
            />
            <p className="mt-5 text-center text-sm text-stone">
              All prices are in KSh (KES) per night.
            </p>
            <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
              {roomCategories.map((category) => (
                <RoomCategoryCard key={category.id} category={category} />
              ))}
            </div>
            <div className="mt-10">
              <AccommodationFacilities />
            </div>
            <div className="mt-6 grid gap-6 lg:grid-cols-2">
              <section
                aria-labelledby="stay-times-heading"
                className="rounded-[16px] border border-ink/10 bg-white p-6 sm:p-8"
              >
                <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-gold">
                  Booking information
                </p>
                <h3 id="stay-times-heading" className="mt-3 font-serif text-2xl text-ink">
                  Check-in & check-out
                </h3>
                <dl className="mt-5 grid gap-3 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="text-stone">Check-in</dt>
                    <dd className="mt-1 font-semibold text-ink">From 2:00 PM</dd>
                  </div>
                  <div>
                    <dt className="text-stone">Standard check-out</dt>
                    <dd className="mt-1 font-semibold text-ink">11:00 AM</dd>
                  </div>
                </dl>
                <p className="mt-4 text-sm leading-6 text-stone">
                  Guests whose check-in takes place after midnight may check out at
                  1:00 PM. This exception does not apply to other late check-outs.
                </p>
              </section>
              <div className="flex flex-col items-start justify-between gap-5 rounded-[16px] border border-ink/10 bg-cream p-6 sm:p-8">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-gold">
                    Stay enquiry
                  </p>
                  <p className="mt-2 max-w-xl text-sm leading-6 text-stone">
                    The form prepares an email or WhatsApp draft. It does not check
                    live availability or process payments.
                  </p>
                </div>
                <a
                  href="#stay-enquiry"
                  className="rounded-[10px] bg-ink px-7 py-4 text-xs font-bold uppercase tracking-[0.16em] text-white transition hover:bg-stone"
                >
                  Enquire about a stay
                </a>
              </div>
            </div>
          </div>
        </section>

        <NatureSection />

        <StayEnquiryForm />

        <section id="dining" className="bg-cream px-5 py-20 sm:px-8 sm:py-28">
          <div className="mx-auto max-w-[1320px]">
            <SectionHeading
              eyebrow="Dining"
              title="A considered table."
              description="Dining and lounge experiences presented with a calm, refined visual language."
              centered
            />
            <div className="mt-14 grid gap-6 md:grid-cols-2">
              <ImageCard
                asset={imageAssets.fineDining}
                title="Fine dining"
                description="Thoughtful food presentation and attentive service."
              />
              <ImageCard
                asset={imageAssets.clubHouse}
                title="Club house"
                description="A lounge and bar atmosphere for relaxed conversation."
              />
            </div>
            <p className="mx-auto mt-8 max-w-2xl text-center text-sm leading-6 text-stone">
              Menu details, opening hours and dining packages will be confirmed by the lodge.
            </p>
          </div>
        </section>

        <section id="events" className="px-5 py-20 sm:px-8 sm:py-28">
          <div className="mx-auto max-w-[1320px]">
            <SectionHeading
              eyebrow="Meetings & Events"
              title="Gather with purpose."
              description="Spaces for conferences, meetings and garden events."
              centered
            />
            <div className="mt-14 grid gap-6 md:grid-cols-2">
              <ImageCard
                asset={imageAssets.conference}
                title="Meetings & conferences"
                description="A modern meeting environment for conferences and structured sessions."
              />
              <ImageCard
                asset={imageAssets.gardenEvents}
                title="Weddings & celebrations"
                description="A garden setting for ceremonies and celebrations. Details pending owner confirmation."
              />
            </div>
            <p className="mx-auto mt-8 max-w-2xl text-center text-sm leading-6 text-stone">
              Capacities, equipment and event packages will be confirmed before publication.
            </p>
          </div>
        </section>

        <section id="experiences" className="bg-ink px-5 py-20 text-white sm:px-8 sm:py-28">
          <div className="mx-auto max-w-[1320px]">
            <SectionHeading
              eyebrow="Experiences"
              title="Move, rest and share the moment."
              description="Recreation and leisure experiences, presented without unverified claims."
              centered
              light
            />
            <div className="mt-14 grid gap-6 lg:grid-cols-12">
              <div className="relative min-h-[520px] overflow-hidden rounded-[16px] lg:col-span-7">
                <Image
                  src={imageAssets.hero.path}
                  alt="Forest and mountain landscape with a river"
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-transparent to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-8">
                  <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-gold">Nature</p>
                  <h3 className="mt-3 font-serif text-4xl text-white">Natural surroundings</h3>
                  <p className="mt-2 text-sm text-white/75">
                    A nature-led setting awaiting verified lodge photography.
                  </p>
                </div>
              </div>
              <div className="grid gap-6 lg:col-span-5">
                <ImageCard
                  asset={imageAssets.swimmingPool}
                  title="Swimming pool"
                  description="A pool and landscaped outdoor setting."
                  dark
                />
                <div className="rounded-[16px] border border-white/10 bg-white/[0.06] p-7">
                  <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-gold">
                    Outdoor experiences
                  </p>
                  <h3 className="mt-4 font-serif text-2xl text-white">
                    Gardens, walks & nearby attractions
                  </h3>
                  <p className="mt-4 text-sm leading-6 text-white/65">
                    Specific outdoor experiences and nearby attractions are pending owner confirmation.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-12 rounded-[16px] border border-white/15 bg-white/[0.04] p-8 sm:p-10">
              <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-gold">
                Team Building Activities
              </p>
              <h3 className="mt-4 font-serif text-3xl text-white">
                A text-led introduction, until an approved photograph is available.
              </h3>
              <p className="mt-4 max-w-2xl text-sm leading-6 text-white/70">
                Team-building details and an approved activity photograph will be added after owner confirmation.
              </p>
            </div>
          </div>
        </section>

        <section id="wellness" className="bg-cream px-5 py-20 sm:px-8 sm:py-28">
          <div className="mx-auto max-w-[1320px]">
            <SectionHeading
              eyebrow="Wellness"
              title="Restore the pace."
              description="Calm spa and fitness experiences, presented with a quiet editorial approach."
              centered
            />
            <div className="mt-14 grid gap-6 md:grid-cols-2">
              <ImageCard
                asset={imageAssets.massage}
                title="Massage & Sauna"
                description="A warm spa room with sauna and treatment facilities."
              />
              <ImageCard
                asset={imageAssets.gym}
                title="Gym & Wellness Centre"
                description="A modern fitness room with cardio and strength equipment."
              />
            </div>
          </div>
        </section>

        <TrustBuildingSection />

        <section id="gallery" className="px-5 py-20 sm:px-8 sm:py-28">
          <div className="mx-auto max-w-[1320px]">
            <SectionHeading
              eyebrow="Gallery"
              title="The visual collection."
              description="A curated visual collection of spaces and experiences."
              centered
            />
            <div className="mt-14 columns-1 gap-5 sm:columns-2 lg:columns-3">
              {galleryAssets.map((asset, index) => (
                <figure
                  key={asset.path}
                  className={`relative mb-5 break-inside-avoid overflow-hidden rounded-[14px] bg-cream ${
                    index % 4 === 0 ? "aspect-[4/5]" : "aspect-[4/3]"
                  }`}
                >
                  <Image
                    src={asset.path}
                    alt={asset.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition duration-500 hover:scale-[1.04]"
                  />
                  <figcaption className="absolute inset-x-0 bottom-0 bg-ink/75 px-4 py-3 text-xs text-white">
                    {asset.category}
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
