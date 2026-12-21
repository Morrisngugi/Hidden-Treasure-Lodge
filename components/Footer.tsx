export function Footer() {
  return (
    <footer id="contact" className="bg-ink text-white">
      <div className="mx-auto grid max-w-[1320px] gap-12 px-5 py-16 sm:px-8 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <p className="font-serif text-3xl">Hidden Treasure Lodge</p>
          <p className="mt-3 font-serif text-xl text-gold">Where Comfort Meets Nature</p>
          <p className="mt-6 max-w-md text-sm leading-6 text-white/65">
            A refined place for accommodation, dining, meetings, experiences and wellness.
          </p>
        </div>

        <div>
          <h2 className="text-xs font-semibold uppercase tracking-[0.24em] text-gold">
            Explore
          </h2>
          <nav aria-label="Footer navigation" className="mt-5 flex flex-col gap-3 text-sm">
            <a href="#accommodation" className="text-white/80 hover:text-white">Accommodation</a>
            <a href="#dining" className="text-white/80 hover:text-white">Dining</a>
            <a href="#events" className="text-white/80 hover:text-white">Meetings & Events</a>
            <a href="#experiences" className="text-white/80 hover:text-white">Experiences</a>
            <a href="#wellness" className="text-white/80 hover:text-white">Wellness</a>
            <a href="#gallery" className="text-white/80 hover:text-white">Gallery</a>
          </nav>
        </div>

        <div>
          <h2 className="text-xs font-semibold uppercase tracking-[0.24em] text-gold">
            Reservations
          </h2>
          <p className="mt-5 text-sm leading-6 text-white/65">
            Contact details and reservation instructions are pending owner confirmation.
          </p>
          <p className="mt-4 text-sm font-semibold text-white">
            Reservation enquiry
          </p>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1320px] flex-col gap-2 px-5 py-5 text-xs text-white/55 sm:px-8 md:flex-row md:items-center md:justify-between">
          <p>© 2026 Hidden Treasure Lodge. All rights reserved.</p>
          <p>Official website — information pending owner confirmation.</p>
        </div>
      </div>
    </footer>
  );
}
