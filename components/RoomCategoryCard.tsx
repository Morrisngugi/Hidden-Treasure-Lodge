import Image from "next/image";
import {
  formatGuestCapacity,
  type RoomCategory,
} from "@/lib/roomCategories";
import { RoomDetailTemplate } from "@/components/RoomDetailTemplate";
import { RoomAmenities } from "@/components/RoomAmenities";
import { ResponsiveImage } from "@/components/ResponsiveImage";
import { roomIconAssets } from "@/lib/images";

type RoomCategoryCardProps = {
  category: RoomCategory;
};

export function RoomCategoryCard({ category }: RoomCategoryCardProps) {
  return (
    <article className="overflow-hidden rounded-[16px] border border-ink/10 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-quiet">
      <div className="relative aspect-[16/10] overflow-hidden bg-cream">
        <ResponsiveImage
          src={category.image.path}
          alt={category.image.alt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 420px"
          className="object-cover"
          style={{ objectPosition: category.image.position }}
        />
      </div>

      <div className="p-7">
        <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-goldContrast">
          Accommodation
        </p>
        <h3 className="mt-3 font-serif text-3xl text-ink">{category.title}</h3>
        <p className="mt-3 text-sm leading-6 text-stone">{category.marketingTagline}</p>
        <p className="mt-4 flex items-center gap-2 text-sm font-semibold text-ink">
          <Image
            src={roomIconAssets.bed.path}
            alt=""
            aria-hidden="true"
            width={roomIconAssets.bed.width}
            height={roomIconAssets.bed.height}
            className="h-5 w-auto shrink-0"
          />
          {category.bedConfiguration}
        </p>
        {category.description ? (
          <p className="mt-3 text-sm leading-6 text-stone">{category.description}</p>
        ) : null}
        <RoomAmenities />

        <ul className="mt-6 divide-y divide-ink/10 border-y border-ink/10" aria-label={`${category.title} nightly rates`}>
          {category.rates.map((rate) => (
            <li key={rate.id} className="flex items-center justify-between gap-3 py-4">
              <div>
                <p className="text-sm font-semibold text-ink">{rate.label}</p>
                <p className="mt-1 text-sm text-stone">
                  <span className="font-bold text-ink">KSh {rate.amount}</span> per room per night
                </p>
                <p className="mt-1 text-xs text-stone">
                  <Image
                    src={roomIconAssets.guest.path}
                    alt=""
                    aria-hidden="true"
                    width={roomIconAssets.guest.width}
                    height={roomIconAssets.guest.height}
                    className="mr-1 inline-block h-4 w-auto align-text-bottom"
                  />
                  Maximum {formatGuestCapacity(rate.maxGuestsPerRoom)} per room
                </p>
              </div>
              <a
                href={`?rate=${encodeURIComponent(rate.id)}#stay-enquiry`}
                aria-label={`Enquire about ${category.title}, ${rate.label}, KSh ${rate.amount} per night`}
                className="shrink-0 rounded-[8px] border border-gold px-3 py-2 text-[10px] font-bold uppercase tracking-[0.08em] text-ink transition hover:bg-gold"
              >
                Enquire
              </a>
            </li>
          ))}
        </ul>

        {category.gallery.length > 0 ? (
          <details className="mt-5 border-t border-ink/10 pt-5">
            <summary className="cursor-pointer text-xs font-bold uppercase tracking-[0.16em] text-ink">
              More room photographs
            </summary>
            <div className="mt-5">
              <RoomDetailTemplate category={category} compact />
            </div>
          </details>
        ) : null}
      </div>
    </article>
  );
}
