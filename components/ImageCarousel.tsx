"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { PhotographyLabel } from "@/components/PhotographyLabel";
import type { ImageAsset } from "@/lib/images";

type ImageCarouselProps = {
  assets: readonly ImageAsset[];
  label: string;
  priority: boolean;
};

export function ImageCarousel({ assets, label, priority }: ImageCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [allowReducedMotionPlayback, setAllowReducedMotionPlayback] = useState(false);
  const activeAsset = assets[activeIndex];
  const playbackAllowed = !prefersReducedMotion || allowReducedMotionPlayback;
  const isAutoPlaying = isPlaying && playbackAllowed && !isHovered && !isFocused;

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setPrefersReducedMotion(mediaQuery.matches);

    updatePreference();
    mediaQuery.addEventListener("change", updatePreference);
    return () => mediaQuery.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    if (!isAutoPlaying || assets.length < 2) {
      return;
    }

    const intervalId = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % assets.length);
    }, 5000);

    return () => window.clearInterval(intervalId);
  }, [activeIndex, assets.length, isAutoPlaying]);

  if (!activeAsset) {
    return null;
  }

  return (
    <div
      role="region"
      aria-label={`${label} photos`}
      aria-roledescription="carousel"
      className="absolute inset-0"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocusCapture={() => setIsFocused(true)}
      onBlurCapture={(event) => {
        if (
          !(event.relatedTarget instanceof Node) ||
          !event.currentTarget.contains(event.relatedTarget)
        ) {
          setIsFocused(false);
        }
      }}
    >
      <Image
        src={activeAsset.path}
        alt={activeAsset.alt}
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        className="object-cover transition duration-500 hover:scale-[1.04]"
        style={{ objectPosition: activeAsset.position }}
        priority={priority}
      />
      <PhotographyLabel asset={activeAsset} />
      {assets.length > 1 && (
        <div className="absolute inset-x-0 bottom-3 z-20 flex items-center justify-between px-3">
          <button
            type="button"
            aria-label={`Previous image in ${label} carousel`}
            onClick={() =>
              setActiveIndex((index) => (index - 1 + assets.length) % assets.length)
            }
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/60 bg-ink/80 text-white shadow-quiet transition hover:bg-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="h-4 w-4"
            >
              <path d="m15 18-6-6 6-6" />
            </svg>
          </button>
          <span
            aria-live={isAutoPlaying ? "off" : "polite"}
            aria-atomic="true"
            className="rounded-full bg-ink/80 px-3 py-1.5 text-xs font-semibold text-white"
          >
            {activeIndex + 1} / {assets.length}
          </span>
          <button
            type="button"
            aria-label={
              isPlaying && playbackAllowed
                ? `Pause ${label} slideshow`
                : `Play ${label} slideshow`
            }
            onClick={() => {
              if (isPlaying && playbackAllowed) {
                setIsPlaying(false);
                return;
              }

              setIsPlaying(true);
              if (prefersReducedMotion) {
                setAllowReducedMotionPlayback(true);
              }
            }}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/60 bg-ink/80 text-white shadow-quiet transition hover:bg-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            {isPlaying && playbackAllowed ? (
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-4 w-4"
              >
                <path d="M8 5h3v14H8zM15 5h3v14h-3z" />
              </svg>
            ) : (
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-4 w-4"
              >
                <path d="m8 5 11 7-11 7z" />
              </svg>
            )}
          </button>
          <button
            type="button"
            aria-label={`Next image in ${label} carousel`}
            onClick={() =>
              setActiveIndex((index) => (index + 1) % assets.length)
            }
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/60 bg-ink/80 text-white shadow-quiet transition hover:bg-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="h-4 w-4"
            >
              <path d="m9 18 6-6-6-6" />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
}
