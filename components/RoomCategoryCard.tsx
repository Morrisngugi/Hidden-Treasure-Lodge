import Image from "next/image";
import type { RoomCategory } from "@/lib/roomCategories";

type RoomCategoryCardProps = {
  category: RoomCategory;
};

export function RoomCategoryCard({ category }: RoomCategoryCardProps) {
  return (
    <article className="overflow-hidden rounded-[16px] border border-ink/10 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-quiet">
      <div className="relative aspect-[16/10] overflow-hidden bg-cream">
        <Image
          src={category.image.path}
          alt={category.image.alt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 420px"
          className="object-cover"
          style={{ objectPosition: category.image.position }}
        />
        <span className="absolute left-4 top-4 rounded-[4px] bg-ink/75 px-3 py-2 text-[9px] font-bold uppercase tracking-[0.16em] text-white">
          Temporary visual reference
        </span>
      </div>

      <div className="p-7">
        <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-gold">
          Room category
        </p>
        <h3 className="mt-3 font-serif text-3xl text-ink">{category.title}</h3>

        <div className="mt-5 border-l-2 border-gold pl-4">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-ink">
            Owner confirmation required
          </p>
          <p className="mt-2 text-sm leading-6 text-stone">
            {category.confirmationNote}
          </p>
        </div>

        <dl className="mt-6 grid gap-3 text-sm">
          <div className="flex items-center justify-between gap-4 border-b border-ink/10 pb-3">
            <dt className="text-stone">Bed & occupancy</dt>
            <dd className="text-right font-semibold text-ink">Pending confirmation</dd>
          </div>
          <div className="flex items-center justify-between gap-4 border-b border-ink/10 pb-3">
            <dt className="text-stone">Amenities</dt>
            <dd className="text-right font-semibold text-ink">Pending confirmation</dd>
          </div>
          <div className="flex items-center justify-between gap-4">
            <dt className="text-stone">Rates</dt>
            <dd className="text-right font-semibold text-ink">Pending confirmation</dd>
          </div>
        </dl>
      </div>
    </article>
  );
}
