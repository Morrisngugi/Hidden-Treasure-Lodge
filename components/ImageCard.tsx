import Image from "next/image";
import type { ImageAsset } from "@/lib/images";

type ImageCardProps = {
  asset: ImageAsset;
  title: string;
  description: string;
  priority?: boolean;
  className?: string;
};

export function ImageCard({
  asset,
  title,
  description,
  priority = false,
  className = "",
}: ImageCardProps) {
  return (
    <article
      className={`overflow-hidden border border-ink/10 bg-white ${className}`}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-cream">
        <Image
          src={asset.path}
          alt={asset.alt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover"
          style={{ objectPosition: asset.position }}
          priority={priority}
        />
        <span className="absolute left-4 top-4 bg-ink/75 px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-white">
          Temporary visual reference
        </span>
      </div>
      <div className="p-6">
        <h3 className="font-serif text-2xl text-ink">{title}</h3>
        <p className="mt-3 text-sm leading-6 text-stone">{description}</p>
      </div>
    </article>
  );
}
