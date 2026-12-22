import type { ImageAsset } from "@/lib/images";

type PhotographyLabelProps = {
  asset: ImageAsset;
  className?: string;
};

export function PhotographyLabel({
  asset,
  className = "bottom-3 right-3",
}: PhotographyLabelProps) {
  if (asset.photographyStatus !== "reference") return null;

  return (
    <span
      className={`absolute z-10 rounded-full bg-ink/80 px-3 py-1.5 text-[10px] font-semibold text-white ${className}`}
    >
      Illustrative image
    </span>
  );
}
