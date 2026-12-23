import { enquiryContacts } from "@/lib/enquiryContacts";

export function Footer() {
  return (
    <footer id="contact" className="bg-[#171310] text-white">
      <div className="h-1 bg-gradient-to-r from-gold via-[#e8c97a] to-gold" />
      <div className="mx-auto grid max-w-[1320px] gap-12 px-5 py-16 sm:px-8 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <p className="font-serif text-3xl">Hidden Treasure Lodge</p>
          <p className="mt-3 font-serif text-xl text-gold">Where Comfort Meets Pleasure</p>
          <p className="mt-6 max-w-md text-sm leading-6 text-white/65">
            A refined place for accommodation, dining, meetings, experiences and wellness.
          </p>
        </div>

        <div>
          <h2 className="text-xs font-bold uppercase tracking-[0.24em] text-gold">
            Explore
          </h2>
          <nav aria-label="Footer navigation" className="mt-5 flex flex-col gap-3 text-sm">
            <a href="#accommodation" className="text-white/75 hover:text-gold">Accommodation</a>
            <a href="#dining" className="text-white/75 hover:text-gold">Dining</a>
            <a href="#events" className="text-white/75 hover:text-gold">Meetings & Events</a>
            <a href="#experiences" className="text-white/75 hover:text-gold">Experiences</a>
            <a href="#wellness" className="text-white/75 hover:text-gold">Wellness</a>
            <a href="#location" className="text-white/75 hover:text-gold">Location</a>
            <a href="#gallery" className="text-white/75 hover:text-gold">Gallery</a>
          </nav>
        </div>

        <div>
          <h2 className="text-xs font-bold uppercase tracking-[0.24em] text-gold">
            Reservations
          </h2>
          <p className="mt-5 text-sm leading-6 text-white/65">
            Use the stay enquiry form to prepare a message for email or WhatsApp. The lodge will
            confirm availability after receiving your enquiry.
          </p>
          <div className="mt-5 flex flex-col gap-3 text-sm">
            <a
              href={enquiryContacts.telephoneHref}
              className="text-white/75 hover:text-gold"
            >
              {enquiryContacts.telephoneDisplay}
            </a>
            <a
              href={`mailto:${enquiryContacts.email}`}
              className="text-white/75 hover:text-gold"
            >
              {enquiryContacts.email}
            </a>
          </div>
          <a
            href="#stay-enquiry"
            className="mt-5 inline-flex rounded-[8px] bg-gold px-5 py-3 text-sm font-bold text-ink"
          >
            Stay enquiry
          </a>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1320px] flex-col gap-2 px-5 py-5 text-xs text-white/55 sm:px-8 md:flex-row md:items-center md:justify-between">
          <p>© 2026 Hidden Treasure Lodge. All rights reserved.</p>
          <p>{enquiryContacts.location}</p>
        </div>
      </div>
    </footer>
  );
}
