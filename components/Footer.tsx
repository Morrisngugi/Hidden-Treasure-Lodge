import { enquiryContacts } from "@/lib/enquiryContacts";

const socialLinks = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/share/19kw4n2KF5/?mibextid=wwXIfr",
  },
  { label: "TikTok", href: "https://vt.tiktok.com/ZSGn6Vovg/" },
  {
    label: "Instagram",
    href: "https://www.instagram.com/hiddentreasurelodge?knvt=MWd6eWY3c2IzMDJoYg==",
  },
];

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
          <nav
            aria-label="Social media"
            className="mt-6 flex flex-wrap gap-x-5 gap-y-3 text-sm"
          >
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Hidden Treasure Lodge on ${link.label}`}
                className="text-white/75 underline decoration-white/25 underline-offset-4 hover:text-gold"
              >
                {link.label}
              </a>
            ))}
          </nav>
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
          <a
            href={enquiryContacts.googleMapsDirectionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Get directions to Hidden Treasure Lodge"
            className="mt-3 inline-flex rounded-[8px] border border-white/30 px-5 py-3 text-sm font-bold text-white transition hover:border-gold hover:text-gold"
          >
            Get Directions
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
