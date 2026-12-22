import { imageAssets, type ImageAsset } from "@/lib/images";

export type RoomRateOption = {
  id: string;
  label: string;
  amount: string;
};

export type RoomCategory = {
  id: "cottages" | "deluxe" | "executive-suite" | "standard";
  title: string;
  image: ImageAsset;
  description: string;
  occupancy: string;
  amenities: string;
  confirmationNote: string;
  rates: RoomRateOption[];
};

export const roomCategories = [
  {
    id: "cottages",
    title: "Cottages",
    image: imageAssets.cottages,
    description:
      "Owner-supplied nightly rates are shown below. Cottage descriptions, amenities and included facilities require confirmation.",
    occupancy: "Use the specific person-count option shown with each rate.",
    amenities: "Pending owner confirmation.",
    confirmationNote:
      "Cottage bed arrangements, facilities and further details have not been confirmed.",
    rates: [
      { id: "cottages-5-persons", label: "5 Persons", amount: "10,500" },
      { id: "cottages-up-to-4-persons", label: "Up to 4 Persons", amount: "10,000" },
    ],
  },
  {
    id: "deluxe",
    title: "Deluxe Room",
    image: imageAssets.accommodation,
    description:
      "The existing lodge listing describes a King-bed room with a balcony for up to 2 guests. Confirm current room details with the lodge.",
    occupancy:
      "Existing listing: maximum 2 guests. Confirm the current occupancy limit.",
    amenities:
      "The existing room listing includes free Wi-Fi, lift access, swimming pool, air conditioning, parking and television. Confirm current availability.",
    confirmationNote:
      "Room details and current amenity availability require lodge confirmation.",
    rates: [
      { id: "deluxe-single-occupancy", label: "Single-Occupancy", amount: "4,000" },
    ],
  },
  {
    id: "executive-suite",
    title: "Executive Suite",
    image: imageAssets.accommodation,
    description:
      "The existing room page describes a sitting room and balcony. Its pages conflict about the bed setup, so confirm the current configuration with the lodge.",
    occupancy:
      "Existing listing: maximum 4 guests. Confirm the current occupancy limit.",
    amenities:
      "The existing room listing includes free Wi-Fi, lift access, swimming pool, air conditioning, parking and television. Confirm current availability.",
    confirmationNote:
      "The existing website conflicts on bed configuration (two Queen beds versus two single beds).",
    rates: [
      { id: "executive-3-persons", label: "3 Persons", amount: "6,500" },
      { id: "executive-4-persons", label: "4 Persons", amount: "7,000" },
      {
        id: "executive-double-single-occupancy",
        label: "Double/Single-Occupancy",
        amount: "6,000",
      },
    ],
  },
  {
    id: "standard",
    title: "Standard Room",
    image: imageAssets.accommodation,
    description:
      "The existing lodge listing describes a Queen-bed room with views toward the swimming pool, forest and Tungu River. Confirm current details with the lodge.",
    occupancy:
      "Existing listing: maximum 2 guests. Confirm the current occupancy limit.",
    amenities:
      "The existing room listing includes free Wi-Fi, lift access, swimming pool, air conditioning, parking and television. Confirm current availability.",
    confirmationNote:
      "Room details and current amenity availability require lodge confirmation.",
    rates: [{ id: "standard", label: "Standard", amount: "3,000" }],
  },
] satisfies RoomCategory[];
