"use client";

import Image from "next/image";
import { useEffect, useState, type MouseEvent } from "react";
import { enquiryContacts } from "@/lib/enquiryContacts";
import { publicAssetPath } from "@/lib/publicAssetPath";

const navigation = [
  { label: "Accommodation", href: "#accommodation" },
  { label: "Dining", href: "#dining" },
  { label: "Meetings & Events", href: "#events" },
  { label: "Experiences", href: "#experiences" },
  { label: "Wellness", href: "#wellness" },
  { label: "Gallery", href: "#gallery" },
  { label: "Get Directions", href: enquiryContacts.googleMapsDirectionsUrl, external: true },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const updateHeader = () => setScrolled(window.scrollY > 24);
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
    return () => window.removeEventListener("scroll", updateHeader);
  }, []);

  function closeMobileMenu(event: MouseEvent<HTMLAnchorElement>) {
    event.currentTarget.closest("details")?.removeAttribute("open");
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled
          ? "border-b border-ink/10 bg-cream/95 shadow-[0_2px_24px_rgba(57,27,15,.12)] backdrop-blur"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-[80px] max-w-[1320px] items-center justify-between px-5 sm:px-8">
        <a href="#top" aria-label="Hidden Treasure Lodge home" className="shrink-0">
          <span className="block rounded-[6px] bg-white/95 px-2 py-1">
            <Image
              src={publicAssetPath("/images/logo-1.png")}
              alt="Hidden Treasure Lodge, Where Comfort Meets Pleasure"
              width={114}
              height={59}
              priority
              className="h-[54px] w-auto"
            />
          </span>
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              target={item.external ? "_blank" : undefined}
              rel={item.external ? "noopener noreferrer" : undefined}
              aria-label={item.external ? "Get directions to Hidden Treasure Lodge" : undefined}
              className={`rounded-[6px] px-3 py-2 text-sm font-semibold transition ${
                scrolled
                  ? "text-ink hover:bg-gold/15 hover:text-ink"
                  : "text-white hover:bg-white/15"
              }`}
            >
              {item.label}
            </a>
          ))}
          <a
            href="#stay-enquiry"
            className="ml-3 rounded-[8px] bg-gold px-5 py-3 text-sm font-bold text-ink transition hover:bg-white"
          >
            Enquire About a Stay
          </a>
        </nav>

        <details className="relative lg:hidden">
          <summary
            aria-label="Open navigation menu"
            className={`flex h-11 w-11 cursor-pointer list-none items-center justify-center rounded-[6px] border ${
              scrolled
                ? "border-ink/20 text-ink"
                : "border-white/50 bg-ink/20 text-white"
            }`}
          >
            <span aria-hidden="true" className="text-xl">☰</span>
          </summary>
          <nav
            aria-label="Mobile navigation"
            className="absolute right-0 top-[52px] w-[min(86vw,360px)] rounded-[14px] border border-ink/10 bg-cream p-5 shadow-quiet"
          >
            <div className="flex flex-col">
              {navigation.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={closeMobileMenu}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noopener noreferrer" : undefined}
                  aria-label={item.external ? "Get directions to Hidden Treasure Lodge" : undefined}
                  className="border-b border-ink/10 py-4 text-base font-semibold text-ink"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#stay-enquiry"
                onClick={closeMobileMenu}
                className="mt-5 rounded-[8px] bg-gold px-5 py-4 text-center text-sm font-bold text-ink"
              >
                Enquire About a Stay
              </a>
            </div>
          </nav>
        </details>
      </div>
    </header>
  );
}
