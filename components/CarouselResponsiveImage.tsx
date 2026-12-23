"use client";

import type { CSSProperties, HTMLAttributes } from "react";
import {
  getResponsiveImagePath,
  getResponsiveImageSrcSet,
} from "@/lib/imageLoader";

type CarouselResponsiveImageProps = {
  src: string;
  alt: string;
  sizes: string;
  priority: boolean;
  fill: boolean;
  className?: string;
  style?: CSSProperties;
  onAnimationEnd?: HTMLAttributes<HTMLImageElement>["onAnimationEnd"];
  "aria-hidden"?: boolean;
};

export function CarouselResponsiveImage({
  src,
  alt,
  sizes,
  priority,
  fill,
  className,
  style,
  onAnimationEnd,
  "aria-hidden": ariaHidden,
}: CarouselResponsiveImageProps) {
  const avifSrcSet = getResponsiveImageSrcSet(src, "avif");
  const webpSrcSet = getResponsiveImageSrcSet(src, "webp");
  const fallbackSrc = avifSrcSet
    ? getResponsiveImagePath(src, 640, "webp")
    : src;

  return (
    <picture
      className={fill ? "absolute inset-0 block h-full w-full" : "block"}
    >
      {avifSrcSet ? (
        <source type="image/avif" srcSet={avifSrcSet} sizes={sizes} />
      ) : null}
      {webpSrcSet ? (
        <source type="image/webp" srcSet={webpSrcSet} sizes={sizes} />
      ) : null}
      <img
        src={fallbackSrc}
        alt={alt}
        sizes={sizes}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
        className={fill ? `h-full w-full ${className ?? ""}` : className}
        style={style}
        onAnimationEnd={onAnimationEnd}
        aria-hidden={ariaHidden}
      />
    </picture>
  );
}
