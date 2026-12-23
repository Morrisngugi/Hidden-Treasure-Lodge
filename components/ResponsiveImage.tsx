import type { CSSProperties, ImgHTMLAttributes } from "react";
import {
  getResponsiveImagePath,
  getResponsiveImageSrcSet,
} from "@/lib/imageLoader";

type ResponsiveImageProps = {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  fill?: boolean;
  width?: number;
  height?: number;
  className?: string;
  style?: CSSProperties;
  "aria-hidden"?: ImgHTMLAttributes<HTMLImageElement>["aria-hidden"];
};

export function ResponsiveImage({
  src,
  alt,
  sizes,
  priority = false,
  fill = false,
  width,
  height,
  className,
  style,
  "aria-hidden": ariaHidden,
}: ResponsiveImageProps) {
  const avifSrcSet = getResponsiveImageSrcSet(src, "avif");
  const webpSrcSet = getResponsiveImageSrcSet(src, "webp");
  const fallbackSrc = avifSrcSet ? getResponsiveImagePath(src, 640, "webp") : src;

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
        width={fill ? undefined : width}
        height={fill ? undefined : height}
        sizes={sizes}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
        className={fill ? `h-full w-full ${className ?? ""}` : className}
        style={style}
        aria-hidden={ariaHidden}
      />
    </picture>
  );
}
