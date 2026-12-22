import { imageAssets, type ImageAsset } from "@/lib/images";

export type RoomCategory = {
  id: "standard" | "deluxe" | "executive-suite";
  title: string;
  image: ImageAsset;
  confirmationNote: string;
};

export const roomCategories = [
  {
    id: "standard",
    title: "Standard Room",
    image: imageAssets.accommodation,
    confirmationNote:
      "Bed type, occupancy, amenities, description and rates require owner confirmation.",
  },
  {
    id: "deluxe",
    title: "Deluxe Room",
    image: imageAssets.accommodation,
    confirmationNote:
      "Bed type, occupancy, amenities, description and rates require owner confirmation.",
  },
  {
    id: "executive-suite",
    title: "Executive Suite",
    image: imageAssets.accommodation,
    confirmationNote:
      "Bed type, occupancy, amenities, description and rates require owner confirmation.",
  },
] satisfies RoomCategory[];
