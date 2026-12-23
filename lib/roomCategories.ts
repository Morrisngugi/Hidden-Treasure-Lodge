import {
  imageAssets,
  type CarouselImageAsset,
  type ImageAsset,
} from "@/lib/images";

export type RoomRateOption = {
  id: string;
  label: string;
  amount: string;
  maxGuestsPerRoom: number;
};

export type RoomCategory = {
  id: "cottages" | "deluxe" | "executive-suite" | "standard";
  title: string;
  image: ImageAsset;
  gallery: CarouselImageAsset[];
  marketingTagline: string;
  description?: string;
  bedConfiguration: string;
  rates: RoomRateOption[];
};

export function formatGuestCapacity(guestCount: number) {
  return `${guestCount} ${guestCount === 1 ? "guest" : "guests"}`;
}

export const roomCategories = [
  {
    id: "cottages",
    title: "Cottages",
    image: imageAssets.cottages,
    gallery: [imageAssets.cottageKitchenette],
    marketingTagline: "Room to settle in, share time and feel at home.",
    description:
      "The Cottages have two bedrooms and one bathroom. A separate room has a set table, microwave, fridge and a sink for cleaning utensils.",
    bedConfiguration: "Two Queen beds.",
    rates: [
      {
        id: "cottages-5-persons",
        label: "5 Persons",
        amount: "10,500",
        maxGuestsPerRoom: 5,
      },
      {
        id: "cottages-up-to-4-persons",
        label: "Up to 4 Persons",
        amount: "10,000",
        maxGuestsPerRoom: 4,
      },
    ],
  },
  {
    id: "deluxe",
    title: "Deluxe Room",
    image: imageAssets.deluxeRoom,
    gallery: [
      imageAssets.deluxeRoomAdditionalPhoto,
      imageAssets.deluxeRoomSecondPhoto,
    ],
    marketingTagline: "A calm, comfortable setting to unwind.",
    bedConfiguration: "One Queen bed.",
    rates: [
      {
        id: "deluxe-single-person",
        label: "Single occupancy (1 person)",
        amount: "4,000",
        maxGuestsPerRoom: 1,
      },
      {
        id: "deluxe-single-occupancy",
        label: "Double occupancy (2 persons)",
        amount: "4,500",
        maxGuestsPerRoom: 2,
      },
    ],
  },
  {
    id: "executive-suite",
    title: "Executive Suite",
    image: imageAssets.executiveSuite,
    gallery: [
      imageAssets.executiveSittingArea,
      imageAssets.executiveSittingAreaAdditionalPhoto,
    ],
    marketingTagline: "Space to rest and enjoy time together.",
    bedConfiguration: "Two Queen beds.",
    rates: [
      {
        id: "executive-3-persons",
        label: "3 Persons",
        amount: "6,500",
        maxGuestsPerRoom: 3,
      },
      {
        id: "executive-4-persons",
        label: "4 Persons",
        amount: "7,000",
        maxGuestsPerRoom: 4,
      },
      {
        id: "executive-double-single-occupancy",
        label: "Double/Single-Occupancy",
        amount: "6,000",
        maxGuestsPerRoom: 2,
      },
    ],
  },
  {
    id: "standard",
    title: "Standard Room",
    image: imageAssets.standardRoom,
    gallery: [
      imageAssets.standardRoomAdditionalPhoto,
      imageAssets.standardRoomSecondPhoto,
    ],
    marketingTagline: "A welcoming place to pause and recharge.",
    bedConfiguration: "One Queen bed.",
    rates: [
      {
        id: "standard-single-person",
        label: "Single occupancy (1 person)",
        amount: "3,000",
        maxGuestsPerRoom: 1,
      },
      {
        id: "standard",
        label: "Double occupancy (2 persons)",
        amount: "3,500",
        maxGuestsPerRoom: 2,
      },
    ],
  },
] satisfies RoomCategory[];
