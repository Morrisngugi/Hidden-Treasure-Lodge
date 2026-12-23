import { Footer } from "@/components/Footer";
import { HeroTypewriter } from "@/components/HeroTypewriter";
import { Header } from "@/components/Header";
import { ImageCard } from "@/components/ImageCard";
import { NatureSection } from "@/components/NatureSection";
import { PhotographyLabel } from "@/components/PhotographyLabel";
import { ResponsiveImage } from "@/components/ResponsiveImage";
import { AccommodationFacilities } from "@/components/AccommodationFacilities";
import { RoomCategoryCard } from "@/components/RoomCategoryCard";
import { SectionHeading } from "@/components/SectionHeading";
import { StayEnquiryForm } from "@/components/StayEnquiryForm";
import { enquiryContacts } from "@/lib/enquiryContacts";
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
          <ResponsiveImage
            src={imageAssets.homeHero.path}
            alt={imageAssets.homeHero.alt}
            fill
            priority
            sizes="100vw"
            className="object-cover"
            style={{ objectPosition: imageAssets.homeHero.position }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-ink/55 via-ink/25 to-ink/75" />
          <PhotographyLabel asset={imageAssets.homeHero} className="bottom-5 right-5" />
          <div className="relative z-10 mx-auto w-full max-w-[1060px] px-5 pb-16 pt-32 text-center sm:px-8">
            <h1
              id="hero-title"
              className="font-serif text-[clamp(3.2rem,8vw,7.5rem)] font-normal leading-[0.94] text-white"
            >
              Where Comfort
              <br />
              Meets Pleasure
            </h1>
            <HeroTypewriter />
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
                Enquire About a Stay
              </a>
            </div>
          </div>
        </section>

        <section id="welcome" className="bg-cream px-5 py-20 sm:px-8 sm:py-28">
          <div className="mx-auto grid max-w-[1320px] gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <div className="relative min-h-[440px] sm:min-h-[560px]">
              <div className="absolute left-0 top-0 h-[82%] w-[76%] overflow-hidden rounded-[18px] shadow-quiet">
                <ResponsiveImage
                  src={imageAssets.accommodation.path}
                  alt={imageAssets.accommodation.alt}
                  fill
                  sizes="(max-width: 1024px) 76vw, 48vw"
                  className="object-cover"
                />
                <PhotographyLabel asset={imageAssets.accommodation} />
              </div>
              <div className="absolute bottom-0 right-0 h-[48%] w-[42%] overflow-hidden rounded-[16px] border-[5px] border-cream shadow-quiet">
                <ResponsiveImage
                  src={imageAssets.cottages.path}
                  alt={imageAssets.cottages.alt}
                  fill
                  sizes="(max-width: 1024px) 42vw, 24vw"
                  className="object-cover"
                />
                <PhotographyLabel asset={imageAssets.cottages} />
              </div>
              <div className="absolute bottom-5 left-5 rounded-[14px] bg-gold px-6 py-5 text-ink shadow-quiet">
                <strong className="block font-serif text-2xl">Comfort</strong>
                <span className="text-[10px] font-bold uppercase tracking-[0.18em]">At the heart of nature</span>
              </div>
            </div>

            <div className="max-w-xl">
              <p className="mb-5 text-[10px] font-bold uppercase tracking-[0.28em] text-goldContrast">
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
                Whether you are planning a stay, a meal, a meeting or a celebration, explore what
                Hidden Treasure Lodge has to offer.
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
              description="Explore the Cottages, Deluxe Room, Executive Suite and Standard Room. Compare room details, guest limits and nightly rates."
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
                <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-goldContrast">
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
                  Guests checking in after midnight may check out at 1:00 PM.
                </p>
              </section>
              <div className="flex flex-col items-start justify-between gap-5 rounded-[16px] border border-ink/10 bg-cream p-6 sm:p-8">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-goldContrast">
                    Stay enquiry
                  </p>
                  <p className="mt-2 max-w-xl text-sm leading-6 text-stone">
                    Use the enquiry form to prepare a message with your preferred dates and
                    accommodation. Send it by email or WhatsApp, and the lodge will respond with
                    availability and booking details.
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
              description="Make time for fine dining and relaxed conversation at the Club House."
              centered
            />
            <div className="mt-14 grid gap-6 md:grid-cols-2">
              <ImageCard
                asset={imageAssets.fineDining}
                additionalAssets={[
                  imageAssets.diningRoomBlueSeating,
                  imageAssets.diningRoomRedSeating,
                  imageAssets.diningBuffetChapati,
                ]}
                title="Fine dining"
                description="A warm restaurant setting for unhurried meals and easy conversation."
              />
              <ImageCard
                asset={imageAssets.clubHouse}
                additionalAssets={[
                  imageAssets.clubHouseDiningRoom,
                  imageAssets.clubHouseBilliards,
                ]}
                title="Club house"
                description="A relaxed lounge for good company and a welcome change of pace."
              />
            </div>
          </div>
        </section>

        <section id="events" className="px-5 py-20 sm:px-8 sm:py-28">
          <div className="mx-auto max-w-[1320px]">
            <SectionHeading
              eyebrow="Meetings & Events"
              title="Gather with purpose."
              description="A welcoming setting for focused conversations and well-planned gatherings."
              centered
            />
            <div className="mt-14 grid gap-6 md:grid-cols-2 md:items-start">
              <ImageCard
                asset={imageAssets.conference}
                title="Bring Ideas Into Focus."
                description="A considered table setup makes space for people to share ideas and hear one another."
              />
              <ImageCard
                asset={imageAssets.gardenEvents}
                additionalAssets={[imageAssets.eventCelebration]}
                title="Make Room for a Good Celebration."
                description="Choose a garden table or a decorated indoor room for the gathering you have in mind."
              />
            </div>
            <p className="mx-auto mt-8 max-w-2xl text-center text-sm leading-6 text-stone">
              Planning a meeting or celebration? Call{" "}
              <a
                href={enquiryContacts.telephoneHref}
                className="text-forest underline underline-offset-4"
              >
                {enquiryContacts.telephoneDisplay}
              </a>{" "}
              or{" "}
              <a
                href={`mailto:${enquiryContacts.email}`}
                className="text-forest underline underline-offset-4"
              >
                email the lodge
              </a>{" "}
              to discuss your plans.
            </p>
          </div>
        </section>

        <section id="experiences" className="bg-ink px-5 py-20 text-white sm:px-8 sm:py-28">
          <div className="mx-auto max-w-[1320px]">
            <SectionHeading
              eyebrow="Experiences"
              title="Move, rest and share the moment."
              description="Enjoy time outdoors, relax by the pool or make room for shared activities."
              centered
              light
            />
            <div className="mt-14 grid gap-6 lg:grid-cols-12">
              <div className="relative min-h-[520px] overflow-hidden rounded-[16px] lg:col-span-7">
                <ResponsiveImage
                  src={imageAssets.hero.path}
                  alt={imageAssets.hero.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover"
                  style={{ objectPosition: imageAssets.hero.position }}
                />
                <PhotographyLabel asset={imageAssets.hero} />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-transparent to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-8">
                  <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-goldOnDark">Nature</p>
                  <h3 className="mt-3 font-serif text-4xl text-white">Find Your Moment of Calm.</h3>
                  <p className="mt-2 text-sm text-white/75">
                    A footbridge, flowing water and garden greenery invite a quieter pace.
                  </p>
                </div>
              </div>
              <div className="grid gap-6 lg:col-span-5">
                <ImageCard
                  asset={imageAssets.swimmingPool}
                  title="Take a Poolside Pause."
                  description="Cool off in the outdoor pool, then linger by the water among the loungers and umbrellas."
                  dark
                />
                <div className="rounded-[16px] border border-white/10 bg-white/[0.06] p-7">
                  <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-goldOnDark">
                    Outdoor experiences
                  </p>
                  <h3 className="mt-4 font-serif text-2xl text-white">
                    Make More of the Outdoors.
                  </h3>
                  <p className="mt-4 text-sm leading-6 text-white/65">
                    Take a breather among the greenery and make time for each other.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-12 grid gap-6 lg:grid-cols-2 lg:items-stretch">
              <div className="rounded-[16px] border border-white/15 bg-white/[0.04] p-8 sm:p-10">
                <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-goldOnDark">
                  Team Building Activities
                </p>
                <h3 className="mt-4 font-serif text-3xl text-white">
                  Bring your team together.
                </h3>
                <p className="mt-4 max-w-2xl text-sm leading-6 text-white/70">
                  Make every challenge a chance to communicate, collaborate and support one another.
                </p>
              </div>
              <ImageCard
                asset={imageAssets.teamBuilding}
                title="Take On the Course Together."
                description="Make every step a shared effort on the lodge's suspended ropes course."
                dark
              />
            </div>
          </div>
        </section>

        <section id="wellness" className="bg-cream px-5 py-20 sm:px-8 sm:py-28">
          <div className="mx-auto max-w-[1320px]">
            <SectionHeading
              eyebrow="Wellness"
              title="Restore the pace."
              description="Take time to recharge with massage, sauna and fitness."
              centered
            />
            <div className="mt-14 grid gap-6 md:grid-cols-2">
              <ImageCard
                asset={imageAssets.massage}
                title="Massage & Sauna"
                description="Slow down with a massage and a quieter moment in the sauna."
              />
              <ImageCard
                asset={imageAssets.gym}
                title="Gym & Wellness Centre"
                description="Keep your movement routine going during your stay."
              />
            </div>
          </div>
        </section>

        <section id="gallery" className="px-5 py-20 sm:px-8 sm:py-28">
          <div className="mx-auto max-w-[1320px]">
            <SectionHeading
              eyebrow="Gallery"
              title="Spaces & experiences."
              description="See the rooms, gathering places and experiences that shape a stay at Hidden Treasure Lodge."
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
                  <ResponsiveImage
                    src={asset.path}
                    alt={asset.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition duration-500 hover:scale-[1.04]"
                  />
                  <PhotographyLabel asset={asset} className="right-3 top-3" />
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
