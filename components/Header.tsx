import Image from "next/image";

const navigation = [
  { label: "Accommodation", href: "#accommodation" },
  { label: "Dining", href: "#dining" },
  { label: "Meetings & Events", href: "#events" },
  { label: "Experiences", href: "#experiences" },
  { label: "Wellness", href: "#wellness" },
  { label: "Gallery", href: "#gallery" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-ink/10 bg-cream/95 backdrop-blur">
      <div className="mx-auto flex h-[76px] max-w-[1320px] items-center justify-between px-5 sm:px-8">
        <a href="#top" aria-label="Hidden Treasure Lodge home" className="shrink-0">
          <Image
            src="/images/logo.jpeg"
            alt="Hidden Treasure Lodge"
            width={530}
            height={331}
            priority
            className="h-[58px] w-auto"
          />
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-7 lg:flex">
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-semibold text-ink transition-colors hover:text-gold"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            className="border border-ink bg-ink px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-stone"
          >
            Reservation enquiry
          </a>
        </nav>

        <details className="relative lg:hidden">
          <summary
            aria-label="Open navigation menu"
            className="flex h-11 w-11 cursor-pointer list-none items-center justify-center border border-ink/20 text-ink"
          >
            <span aria-hidden="true" className="text-xl">☰</span>
          </summary>
          <nav
            aria-label="Mobile navigation"
            className="absolute right-0 top-[52px] w-[min(86vw,360px)] border border-ink/10 bg-cream p-5 shadow-quiet"
          >
            <div className="flex flex-col">
              {navigation.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="border-b border-ink/10 py-4 text-base font-semibold text-ink"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#contact"
                className="mt-5 bg-ink px-5 py-4 text-center text-sm font-semibold text-white"
              >
                Reservation enquiry
              </a>
            </div>
          </nav>
        </details>
      </div>
    </header>
  );
}
