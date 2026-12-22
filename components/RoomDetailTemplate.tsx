import Image from "next/image";
import {
  formatGuestCapacity,
  type RoomCategory,
} from "@/lib/roomCategories";
import { roomIconAssets } from "@/lib/images";

type RoomDetailTemplateProps = {
  category: RoomCategory;
  compact?: boolean;
};

export function RoomDetailTemplate({
  category,
  compact = false,
}: RoomDetailTemplateProps) {
  if (compact) {
    return (
      <div>
        <dl className="grid gap-4 text-sm">
          <div className="border-b border-ink/10 pb-4">
            <dt className="text-stone">Bed configuration</dt>
            <dd className="mt-2 flex items-start gap-2 font-semibold text-ink">
              <Image
                src={roomIconAssets.bed.path}
                alt=""
                aria-hidden="true"
                width={roomIconAssets.bed.width}
                height={roomIconAssets.bed.height}
                className="mt-0.5 h-5 w-auto shrink-0"
              />
              <span>{category.bedConfiguration}</span>
            </dd>
          </div>
          <div className="border-b border-ink/10 pb-4">
            <dt className="text-stone">Occupancy details</dt>
            <dd className="mt-1 font-semibold text-ink">{category.occupancy}</dd>
          </div>
          {category.confirmationNote && (
            <div>
              <dt className="text-stone">Owner confirmation required</dt>
              <dd className="mt-1 font-semibold text-ink">{category.confirmationNote}</dd>
            </div>
          )}
        </dl>
        {category.gallery.length > 0 && (
          <div className="mt-6">
            <h4 className="text-xs font-bold uppercase tracking-[0.14em] text-ink">
              More room photographs
            </h4>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {category.gallery.map((photo) => (
                <figure key={photo.path} className="overflow-hidden rounded-[10px]">
                  <div className="relative aspect-[4/3] bg-cream">
                    <Image
                      src={photo.path}
                      alt={photo.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, 300px"
                      className="object-cover"
                      style={{ objectPosition: photo.position }}
                    />
                  </div>
                  <figcaption className="bg-cream px-3 py-2 text-xs leading-5 text-stone">
                    {photo.alt}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <article className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
      <div className="relative aspect-[16/10] overflow-hidden rounded-[16px] bg-cream">
        <Image
          src={category.image.path}
          alt={category.image.alt}
          fill
          sizes="(max-width: 1024px) 100vw, 60vw"
          className="object-cover"
          style={{ objectPosition: category.image.position }}
        />
        {category.image.photographyStatus === "reference" && (
          <p className="absolute inset-x-0 bottom-0 bg-ink/80 px-3 py-2 text-center text-[10px] font-semibold text-white">
            Reference image — not verified lodge photography
          </p>
        )}
      </div>

      <div>
        <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-gold">
          Room category
        </p>
        <h2 className="mt-3 font-serif text-4xl text-ink">{category.title}</h2>
        <p className="mt-5 text-base leading-7 text-stone">{category.description}</p>

        <dl className="mt-7 grid gap-4 text-sm">
          <div className="border-b border-ink/10 pb-4">
            <dt className="text-stone">Occupancy</dt>
            <dd className="mt-1 font-semibold text-ink">{category.occupancy}</dd>
          </div>
          <div className="border-b border-ink/10 pb-4">
            <dt className="text-stone">Bed configuration</dt>
            <dd className="mt-2 flex items-start gap-2 font-semibold text-ink">
              <Image
                src={roomIconAssets.bed.path}
                alt=""
                aria-hidden="true"
                width={roomIconAssets.bed.width}
                height={roomIconAssets.bed.height}
                className="mt-0.5 h-5 w-auto shrink-0"
              />
              <span>{category.bedConfiguration}</span>
            </dd>
          </div>
          <div>
            <dt className="text-stone">Rates</dt>
            <dd className="mt-1 grid gap-2 font-semibold text-ink">
              {category.rates.map((rate) => (
                <span key={rate.id}>
                  {rate.label}: KSh {rate.amount} per room per night · maximum{" "}
                  {formatGuestCapacity(rate.maxGuestsPerRoom)} per room
                </span>
              ))}
            </dd>
          </div>
        </dl>

        {category.confirmationNote && (
          <p className="mt-6 border-l-2 border-gold pl-4 text-sm leading-6 text-stone">
            {category.confirmationNote}
          </p>
        )}

        <a
          href="#stay-enquiry"
          className="mt-8 inline-flex rounded-[10px] bg-ink px-7 py-4 text-xs font-bold uppercase tracking-[0.16em] text-white transition hover:bg-stone"
        >
          Enquire About This Room
        </a>
      </div>
    </article>
  );
}
