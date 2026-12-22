import Image from "next/image";
import type { RoomCategory } from "@/lib/roomCategories";
import { RoomDetailTemplate } from "@/components/RoomDetailTemplate";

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
      </div>

      <div className="p-7">
        <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-gold">
          Room category
        </p>
        <h3 className="mt-3 font-serif text-3xl text-ink">{category.title}</h3>
        <p className="mt-4 text-sm leading-6 text-stone">{category.description}</p>

        <details className="mt-6 border-t border-ink/10 pt-5">
          <summary className="cursor-pointer text-xs font-bold uppercase tracking-[0.16em] text-ink">
            View Details
          </summary>
          <div className="mt-5">
            <RoomDetailTemplate category={category} compact />
          </div>
        </details>

        <a
          href="#stay-enquiry"
          aria-label={`Enquire about ${category.title}`}
          className="mt-6 inline-flex rounded-[10px] border-2 border-gold px-6 py-3 text-xs font-bold uppercase tracking-[0.16em] text-ink transition hover:bg-gold"
        >
          Enquire About This Room
        </a>
      </div>
    </article>
  );
}
