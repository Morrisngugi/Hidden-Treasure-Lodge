import responsiveManifest from "@/lib/imageResponsiveManifest.json";

type ResponsiveManifestEntry = {
  maxWidth: number;
  availableWidths: number[];
};

type ImageLoaderProps = {
  src: string;
  width: number;
};

type ResponsiveImageFormat = "avif" | "webp";

const manifest = responsiveManifest as Record<string, ResponsiveManifestEntry>;
const publicBasePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

function getRelativeImagePath(src: string) {
  const decodedSource = decodeURIComponent(src);
  const sourceWithoutBase =
    publicBasePath && decodedSource.startsWith(publicBasePath)
      ? decodedSource.slice(publicBasePath.length)
      : decodedSource;

  return sourceWithoutBase.startsWith("/images/")
    ? sourceWithoutBase.slice("/images/".length)
    : null;
}

function getResponsiveWidth(
  entry: ResponsiveManifestEntry,
  requestedWidth: number,
) {
  return (
    entry.availableWidths.find((width) => width >= requestedWidth) ??
    entry.maxWidth
  );
}

export function getResponsiveImagePath(
  src: string,
  width: number,
  format: ResponsiveImageFormat = "webp",
) {
  const relativeImagePath = getRelativeImagePath(src);
  const entry = relativeImagePath
    ? manifest[relativeImagePath]
    : undefined;

  if (!relativeImagePath || !entry) {
    return src;
  }

  const responsiveWidth = getResponsiveWidth(entry, width);
  const responsiveStem = relativeImagePath.replace(/\.[^.]+$/, "");
  return encodeURI(
    `${publicBasePath}/images/responsive/${responsiveStem}-${responsiveWidth}.${format}`,
  );
}

export function getResponsiveImageSrcSet(
  src: string,
  format: ResponsiveImageFormat = "webp",
) {
  const relativeImagePath = getRelativeImagePath(src);
  const entry = relativeImagePath
    ? manifest[relativeImagePath]
    : undefined;

  if (!relativeImagePath || !entry) {
    return undefined;
  }

  return entry.availableWidths
    .map(
      (width) =>
        `${getResponsiveImagePath(src, width, format)} ${width}w`,
    )
    .join(", ");
}

export default function imageLoader({ src, width }: ImageLoaderProps) {
  return getResponsiveImagePath(src, width);
}
