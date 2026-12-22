import { imageAssets, type ImageAsset } from "@/lib/images";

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
  gallery: ImageAsset[];
  description: string;
  occupancy: string;
  bedConfiguration: string;
  confirmationNote?: string;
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
    gallery: [],
    description:
      "The Cottages have two bedrooms, each with a Queen bed, and one bathroom. An additional room has a set table, microwave, fridge and a sink for cleaning utensils. There is no lift access to the Cottages.",
    occupancy: "Use the specific person-count option shown with each rate.",
    bedConfiguration: "Two Queen beds, one in each bedroom.",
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
    gallery: [imageAssets.deluxeRoomBalcony],
    description:
      "The lodge confirms one Queen bed. Legacy copy also describes one bedroom and bathroom, a balcony and in-room TV. It presents the balcony as a place to sit as the sun sets and positions the room for couples or business travellers. Confirm other current details.",
    occupancy:
      "The legacy page lists up to 2 guests. The Single-Occupancy rate option is configured for 1 guest per room.",
    bedConfiguration: "One Queen bed.",
    confirmationNote:
      "The Queen bed configuration is confirmed. Confirm whether the legacy room layout, bathroom, in-room TV and balcony details reflect the current Deluxe inventory.",
    rates: [
      {
        id: "deluxe-single-occupancy",
        label: "Single-Occupancy",
        amount: "4,000",
        maxGuestsPerRoom: 1,
      },
    ],
  },
  {
    id: "executive-suite",
    title: "Executive Suite",
    image: imageAssets.executiveSuite,
    gallery: [imageAssets.executiveSittingArea],
    description:
      "Legacy copy describes two Queen beds, a sitting room and a large balcony with an unspecified view; room facts list one bedroom and one bathroom. Confirm that the non-bed room details remain current.",
    occupancy:
      "The legacy listing states up to 4 guests. Maximum occupancy is configured separately for each pricing option.",
    bedConfiguration: "Two Queen beds.",
    confirmationNote:
      "The lodge has confirmed two Queen beds. Confirm whether the legacy sitting room, balcony and view details reflect the current suite.",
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
    gallery: [],
    description:
      "The lodge confirms the Queen bed configuration. Legacy copy also describes one bedroom and bathroom, views toward the pool, forest, Tungu River and sunsets, and a balcony/terrace. Confirm that these other details remain current.",
    occupancy:
      "The legacy page lists up to 2 guests. The Standard rate option is configured for 2 guests per room.",
    bedConfiguration: "One Queen bed.",
    confirmationNote:
      "The lodge has confirmed one Queen bed. Confirm whether the legacy room layout, views and balcony/terrace details remain current.",
    rates: [
      {
        id: "standard",
        label: "Standard",
        amount: "3,000",
        maxGuestsPerRoom: 2,
      },
    ],
  },
] satisfies RoomCategory[];
