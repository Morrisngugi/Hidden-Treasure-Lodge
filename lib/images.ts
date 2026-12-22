import { publicAssetPath } from "@/lib/publicAssetPath";

export type ImageCategory =
  | "Accommodation"
  | "Conference Hall"
  | "Fine Dining"
  | "Club House"
  | "Garden Events"
  | "Swimming Pool"
  | "Nature View"
  | "Bonfire"
  | "Massage & Sauna"
  | "Self-Catering Cottages"
  | "Ziplining"
  | "Gym & Wellness Centre"
  | "Property Exterior";

export type ImagePlacement =
  | "Homepage hero"
  | "Accommodation introduction"
  | "Dining introduction"
  | "Conference and events"
  | "Experience"
  | "Wellness"
  | "Gallery";

export type ImageAsset = {
  path: string;
  category: ImageCategory;
  alt: string;
  placement: ImagePlacement;
  position: string;
  temporaryStatus: "unconfirmed temporary reference";
};

export const imageAssets = {
  homeHero: {
    path: publicAssetPath("/images/Hero.jpg"),
    category: "Property Exterior",
    alt: "Hidden Treasure Lodge exterior building and landscaped grounds.",
    placement: "Homepage hero",
    position: "center",
    temporaryStatus: "unconfirmed temporary reference",
  },
  hero: {
    path: publicAssetPath("/images/Nature View.jpg"),
    category: "Nature View",
    alt: "Forest and mountain landscape with a river.",
    placement: "Homepage hero",
    position: "center",
    temporaryStatus: "unconfirmed temporary reference",
  },
  accommodation: {
    path: publicAssetPath("/images/Accommodation.jpg"),
    category: "Accommodation",
    alt: "Warm guest room with a large bed, lounge seating and forest-facing windows.",
    placement: "Accommodation introduction",
    position: "center",
    temporaryStatus: "unconfirmed temporary reference",
  },
  cottages: {
    path: publicAssetPath("/images/Self-Catering Cottages.jpg"),
    category: "Self-Catering Cottages",
    alt: "Cottage exterior beside a landscaped pool.",
    placement: "Accommodation introduction",
    position: "center",
    temporaryStatus: "unconfirmed temporary reference",
  },
  fineDining: {
    path: publicAssetPath("/images/Fine Dining.jpg"),
    category: "Fine Dining",
    alt: "Fine-dining plate with vegetables and sauce being poured.",
    placement: "Dining introduction",
    position: "center",
    temporaryStatus: "unconfirmed temporary reference",
  },
  clubHouse: {
    path: publicAssetPath("/images/Club House.jpg"),
    category: "Club House",
    alt: "Lounge and bar interior with brown sofas and pendant lights.",
    placement: "Dining introduction",
    position: "center",
    temporaryStatus: "unconfirmed temporary reference",
  },
  conference: {
    path: publicAssetPath("/images/Conference Hall.jpg"),
    category: "Conference Hall",
    alt: "Modern conference room arranged with tables and chairs.",
    placement: "Conference and events",
    position: "center",
    temporaryStatus: "unconfirmed temporary reference",
  },
  gardenEvents: {
    path: publicAssetPath("/images/Garden Events.jpg"),
    category: "Garden Events",
    alt: "White ceremony chairs arranged along a garden aisle.",
    placement: "Conference and events",
    position: "center",
    temporaryStatus: "unconfirmed temporary reference",
  },
  ziplining: {
    path: publicAssetPath("/images/Ziplining.jpg"),
    category: "Ziplining",
    alt: "Participant travelling on a zipline through dense forest.",
    placement: "Experience",
    position: "center",
    temporaryStatus: "unconfirmed temporary reference",
  },
  swimmingPool: {
    path: publicAssetPath("/images/Swimming Pool.jpg"),
    category: "Swimming Pool",
    alt: "Curved swimming pool with loungers and a resort building.",
    placement: "Experience",
    position: "center",
    temporaryStatus: "unconfirmed temporary reference",
  },
  bonfire: {
    path: publicAssetPath("/images/Bonfire.jpg"),
    category: "Bonfire",
    alt: "Outdoor bonfire with lanterns and dining tables at dusk.",
    placement: "Experience",
    position: "center",
    temporaryStatus: "unconfirmed temporary reference",
  },
  massage: {
    path: publicAssetPath("/images/Massage & Sauna.jpg"),
    category: "Massage & Sauna",
    alt: "Spa treatment room with a sauna and massage bed.",
    placement: "Wellness",
    position: "center",
    temporaryStatus: "unconfirmed temporary reference",
  },
  gym: {
    path: publicAssetPath("/images/Gym & Wellness Centre.jpg"),
    category: "Gym & Wellness Centre",
    alt: "Modern fitness room with treadmills and exercise bikes.",
    placement: "Wellness",
    position: "center",
    temporaryStatus: "unconfirmed temporary reference",
  },
} satisfies Record<string, ImageAsset>;

export const galleryAssets = [
  imageAssets.hero,
  imageAssets.accommodation,
  imageAssets.swimmingPool,
  imageAssets.cottages,
  imageAssets.fineDining,
  imageAssets.conference,
  imageAssets.gardenEvents,
  imageAssets.massage,
  imageAssets.gym,
  imageAssets.ziplining,
  imageAssets.bonfire,
  imageAssets.clubHouse,
] satisfies ImageAsset[];
