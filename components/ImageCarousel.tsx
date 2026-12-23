"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { PhotographyLabel } from "@/components/PhotographyLabel";
import { CarouselResponsiveImage } from "@/components/CarouselResponsiveImage";
import {
  getResponsiveImagePath,
  getResponsiveImageSrcSet,
} from "@/lib/imageLoader";
import type { CarouselImageAsset } from "@/lib/images";
import type {
  KeyboardEvent as ReactKeyboardEvent,
  PointerEvent as ReactPointerEvent,
} from "react";

type ImageCarouselProps = {
  assets: readonly CarouselImageAsset[];
  label: string;
  priority: boolean;
  aspect: "standard" | "wide";
};

type SlideDirection = "forward" | "backward";

export function ImageCarousel({
  assets,
  label,
  priority,
  aspect,
}: ImageCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [previousIndex, setPreviousIndex] = useState<number | null>(null);
  const [slideDirection, setSlideDirection] = useState<SlideDirection>("forward");
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [allowReducedMotionPlayback, setAllowReducedMotionPlayback] = useState(false);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const activeAsset = assets[activeIndex];
  const previousAsset = previousIndex === null ? null : assets[previousIndex];
  const nextAssetPath =
    assets.length > 1
      ? assets[(activeIndex + 1) % assets.length]?.path
      : undefined;
  const playbackAllowed = !prefersReducedMotion || allowReducedMotionPlayback;
  const isAutoPlaying = isPlaying && playbackAllowed && !isHovered && !isFocused;
  const showSlide = useCallback(
    (direction: SlideDirection) => {
      if (assets.length < 2) {
        return;
      }

      const nextIndex =
        direction === "forward"
          ? (activeIndex + 1) % assets.length
          : (activeIndex - 1 + assets.length) % assets.length;

      setPreviousIndex(activeIndex);
      setSlideDirection(direction);
      setIsTransitioning(true);
      setActiveIndex(nextIndex);
    },
    [activeIndex, assets.length],
  );
  const handleKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      showSlide("backward");
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      showSlide("forward");
    }
  };
  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "touch") return;

    touchStart.current = { x: event.clientX, y: event.clientY };
    event.currentTarget.setPointerCapture(event.pointerId);
  };
  const handlePointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start || event.pointerType !== "touch") return;

    const deltaX = event.clientX - start.x;
    const deltaY = event.clientY - start.y;
    if (Math.abs(deltaX) < 48 || Math.abs(deltaX) <= Math.abs(deltaY)) return;

    showSlide(deltaX < 0 ? "forward" : "backward");
  };

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setPrefersReducedMotion(mediaQuery.matches);

    updatePreference();
    mediaQuery.addEventListener("change", updatePreference);
    return () => mediaQuery.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    if (!nextAssetPath) {
      return;
    }

    const preloadedImage = new window.Image();
    preloadedImage.decoding = "async";
    preloadedImage.sizes =
      "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw";
    preloadedImage.srcset =
      getResponsiveImageSrcSet(nextAssetPath, "avif") ?? "";
    preloadedImage.src = getResponsiveImagePath(nextAssetPath, 640, "webp");
  }, [nextAssetPath]);

  useEffect(() => {
    if (!isAutoPlaying || assets.length < 2) {
      return;
    }

    const timeoutId = window.setTimeout(() => showSlide("forward"), 5000);

    return () => window.clearTimeout(timeoutId);
  }, [assets.length, isAutoPlaying, showSlide]);

  if (!activeAsset) {
    return null;
  }

  const slideNumber = String(activeIndex + 1).padStart(2, "0");
  const slideCount = String(assets.length).padStart(2, "0");
  const progress = ((activeIndex + 1) / assets.length) * 100;

  return (
    <div
      role="region"
      aria-label={`${label} photos`}
      aria-roledescription="carousel"
      className="bg-white"
      onKeyDown={handleKeyDown}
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
      <figure className="m-0">
        <div
          className={`group relative overflow-hidden bg-charcoal touch-pan-y ${
            aspect === "wide" ? "aspect-[16/10]" : "aspect-[4/3]"
          }`}
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          onPointerCancel={() => {
            touchStart.current = null;
          }}
        >
          {isTransitioning && previousAsset && (
            <CarouselResponsiveImage
              key={`previous-${previousAsset.path}`}
              src={previousAsset.path}
              alt=""
              aria-hidden={true}
              fill
              priority={false}
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className={
                slideDirection === "forward"
                  ? "carousel-slide-out-to-right object-cover"
                  : "carousel-slide-out-to-left object-cover"
              }
              style={{ objectPosition: previousAsset.position }}
            />
          )}
          <CarouselResponsiveImage
            key={`active-${activeAsset.path}`}
            src={activeAsset.path}
            alt={activeAsset.alt}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className={`object-cover ${
              isTransitioning
                ? slideDirection === "forward"
                  ? "carousel-slide-in-from-left"
                  : "carousel-slide-in-from-right"
                : ""
            }`}
            style={{ objectPosition: activeAsset.position }}
            priority={priority}
            onAnimationEnd={() => {
              setPreviousIndex(null);
              setIsTransitioning(false);
            }}
          />
          <PhotographyLabel asset={activeAsset} />
        </div>

        <figcaption className="border-b border-ink/10 bg-cream px-4 pb-4 pt-3 sm:px-5">
          <div
            aria-live={isAutoPlaying ? "off" : "polite"}
            aria-atomic="true"
            className="min-h-[6.25rem]"
          >
            <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-forest">
              {activeAsset.marketingCopy.category}
            </p>
            <h4 className="mt-1 font-serif text-base leading-snug text-ink sm:text-lg">
              {activeAsset.marketingCopy.headline}
            </h4>
            <p className="mt-1 text-xs leading-5 text-stone sm:text-sm">
              {activeAsset.marketingCopy.supporting}
            </p>
          </div>
          {assets.length > 1 && (
            <>
              <div className="mt-3 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label={`Previous image in ${label} carousel`}
                    onClick={() => showSlide("backward")}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-ink/15 bg-white text-ink transition-colors hover:border-forest hover:text-forest focus-visible:ring-forest"
                  >
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      className="h-4 w-4"
                    >
                      <path d="m15 18-6-6 6-6" />
                    </svg>
                  </button>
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
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-ink/15 bg-white text-ink transition-colors hover:border-forest hover:text-forest focus-visible:ring-forest"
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
                    onClick={() => showSlide("forward")}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-ink/15 bg-white text-ink transition-colors hover:border-forest hover:text-forest focus-visible:ring-forest"
                  >
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      className="h-4 w-4"
                    >
                      <path d="m9 18 6-6-6-6" />
                    </svg>
                  </button>
                </div>
                <span
                  aria-live={isAutoPlaying ? "off" : "polite"}
                  aria-atomic="true"
                  className="shrink-0 font-serif text-sm tracking-[0.12em] text-ink"
                >
                  {slideNumber} <span className="text-goldContrast">/</span> {slideCount}
                </span>
              </div>
              <div
                role="progressbar"
                aria-label={`${label} slideshow progress`}
                aria-valuemin={1}
                aria-valuemax={assets.length}
                aria-valuenow={activeIndex + 1}
                aria-valuetext={`Slide ${activeIndex + 1} of ${assets.length}`}
                className="mt-4 h-[2px] overflow-hidden bg-ink/10"
              >
                <div
                  className="h-full bg-forest transition-[width] duration-500 ease-out"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </>
          )}
        </figcaption>
      </figure>
    </div>
  );
}
