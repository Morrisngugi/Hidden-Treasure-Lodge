import { ImageCarousel } from "@/components/ImageCarousel";
import { ResponsiveImage } from "@/components/ResponsiveImage";
import type { CarouselImageAsset, ImageAsset } from "@/lib/images";
import { PhotographyLabel } from "@/components/PhotographyLabel";

type ImageCardBaseProps = {
  title: string;
  description: string;
  priority?: boolean;
  aspect?: "standard" | "wide";
  dark?: boolean;
};

type ImageCardProps = ImageCardBaseProps &
  (
    | {
        asset: CarouselImageAsset;
        additionalAssets: readonly CarouselImageAsset[];
      }
    | {
        asset: ImageAsset;
        additionalAssets?: undefined;
      }
  );

export function ImageCard({
  asset,
  additionalAssets,
  title,
  description,
  priority = false,
  aspect = "standard",
  dark = false,
}: ImageCardProps) {
  return (
    <article
      className={`flex flex-col overflow-hidden rounded-[16px] border transition duration-300 hover:-translate-y-1 hover:shadow-quiet ${
        dark
          ? "border-white/10 bg-white/[0.06]"
          : "border-ink/10 bg-white"
      }`}
    >
      <div className="order-2 p-7">
        <h3 className={`font-serif text-2xl ${dark ? "text-white" : "text-ink"}`}>
          {title}
        </h3>
        <p className={`mt-3 text-sm leading-6 ${dark ? "text-white/65" : "text-stone"}`}>
          {description}
        </p>
      </div>
      <div className="order-1">
        {additionalAssets && additionalAssets.length > 0 ? (
          <ImageCarousel
            assets={[asset, ...additionalAssets]}
            label={title}
            priority={priority}
            aspect={aspect}
          />
        ) : (
          <div
            className={`relative overflow-hidden bg-cream ${
              aspect === "wide" ? "aspect-[16/10]" : "aspect-[4/3]"
            }`}
          >
            <ResponsiveImage
              src={asset.path}
              alt={asset.alt}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover transition duration-500 hover:scale-[1.04]"
              style={{ objectPosition: asset.position }}
              priority={priority}
            />
            <PhotographyLabel asset={asset} />
          </div>
        )}
      </div>
    </article>
  );
}
