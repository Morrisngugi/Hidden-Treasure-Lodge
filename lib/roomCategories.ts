import { imageAssets, type ImageAsset } from "@/lib/images";

export type RoomCategory = {
  id: "standard" | "deluxe" | "executive-suite";
  title: string;
  image: ImageAsset;
  description: string;
  occupancy: string;
  amenities: string;
  confirmationNote: string;
};

export const roomCategories = [
  {
    id: "standard",
    title: "Standard Room",
    image: imageAssets.accommodation,
    description:
      "A room category identified on the existing lodge website. The final description is pending owner confirmation.",
    occupancy: "Pending owner confirmation",
    amenities: "Pending owner confirmation",
    confirmationNote:
      "Bed type, occupancy, amenities, description and rates require owner confirmation.",
  },
  {
    id: "deluxe",
    title: "Deluxe Room",
    image: imageAssets.accommodation,
    description:
      "A room category identified on the existing lodge website. The final description is pending owner confirmation.",
    occupancy: "Pending owner confirmation",
    amenities: "Pending owner confirmation",
    confirmationNote:
      "Bed type, occupancy, amenities, description and rates require owner confirmation.",
  },
  {
    id: "executive-suite",
    title: "Executive Suite",
    image: imageAssets.accommodation,
    description:
      "A room category identified on the existing lodge website. The final description is pending owner confirmation.",
    occupancy: "Pending owner confirmation",
    amenities: "Pending owner confirmation",
    confirmationNote:
      "Bed type, occupancy, amenities, description and rates require owner confirmation.",
  },
] satisfies RoomCategory[];
