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
  | "Team Building Activities"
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
  photographyStatus: "reference" | "owner-authorized";
  marketingCopy?: CarouselMarketingCopy;
};

export type CarouselMarketingCopy = {
  category: string;
  headline: string;
  supporting: string;
};

export type CarouselImageAsset = ImageAsset & {
  marketingCopy: CarouselMarketingCopy;
};

export const imageAssets = {
  homeHero: {
    path: publicAssetPath("/images/Hero.jpg"),
    category: "Property Exterior",
    alt: "Hidden Treasure Lodge exterior building and landscaped grounds.",
    placement: "Homepage hero",
    position: "center",
    photographyStatus: "reference",
  },
  hero: {
    path: publicAssetPath("/images/Nature View.jpg"),
    category: "Nature View",
    alt: "Forest and mountain landscape with a river.",
    placement: "Homepage hero",
    position: "center",
    photographyStatus: "reference",
  },
  accommodation: {
    path: publicAssetPath("/images/rooms/Standard room 1.jpeg"),
    category: "Accommodation",
    alt: "Guest room with a white bed, turquoise bedding and an open doorway.",
    placement: "Accommodation introduction",
    position: "center",
    photographyStatus: "owner-authorized",
  },
  cottages: {
    path: publicAssetPath("/images/rooms/Cottage tableroom.jpeg"),
    category: "Self-Catering Cottages",
    alt: "Cottage living and dining area with a table, sofa and kitchenette.",
    placement: "Accommodation introduction",
    position: "center",
    photographyStatus: "owner-authorized",
  },
  cottageKitchenette: {
    path: publicAssetPath("/images/rooms/Cottage sink.jpeg"),
    category: "Self-Catering Cottages",
    alt: "Kitchenette sink and counter framed by yellow curtains.",
    placement: "Accommodation introduction",
    position: "center",
    photographyStatus: "owner-authorized",
  },
  standardRoom: {
    path: publicAssetPath("/images/rooms/standard-room.jpg"),
    category: "Accommodation",
    alt: "Standard room with a white bed, teal bedding and matching curtains.",
    placement: "Accommodation introduction",
    position: "center",
    photographyStatus: "owner-authorized",
  },
  standardRoomAdditionalPhoto: {
    path: publicAssetPath("/images/rooms/Standard room 1.jpeg"),
    category: "Accommodation",
    alt: "Standard room with a white bed, turquoise bedding and an open doorway.",
    placement: "Accommodation introduction",
    position: "center",
    photographyStatus: "owner-authorized",
  },
  standardRoomSecondPhoto: {
    path: publicAssetPath("/images/rooms/standard 1.jpeg"),
    category: "Accommodation",
    alt: "White bed with yellow cushions and a decorative towel arrangement.",
    placement: "Accommodation introduction",
    position: "center",
    photographyStatus: "owner-authorized",
  },
  deluxeRoom: {
    path: publicAssetPath("/images/rooms/deluxe-room.jpg"),
    category: "Accommodation",
    alt: "Deluxe room with a white bed and yellow accents.",
    placement: "Accommodation introduction",
    position: "center",
    photographyStatus: "owner-authorized",
  },
  deluxeRoomAdditionalPhoto: {
    path: publicAssetPath("/images/rooms/deluxe-room-balcony.jpg"),
    category: "Accommodation",
    alt: "Deluxe room with a bed, yellow curtains and a window.",
    placement: "Accommodation introduction",
    position: "center",
    photographyStatus: "owner-authorized",
  },
  deluxeRoomSecondPhoto: {
    path: publicAssetPath("/images/rooms/durex 1.jpeg"),
    category: "Accommodation",
    alt: "Guest room with a white bed and turquoise curtains.",
    placement: "Accommodation introduction",
    position: "center",
    photographyStatus: "owner-authorized",
  },
  executiveSuite: {
    path: publicAssetPath("/images/rooms/executive-suite.jpg"),
    category: "Accommodation",
    alt: "Executive Suite bedroom with white bedding and yellow accents.",
    placement: "Accommodation introduction",
    position: "center",
    photographyStatus: "owner-authorized",
  },
  executiveSittingAreaAdditionalPhoto: {
    path: publicAssetPath("/images/rooms/Executing sitting.jpeg"),
    category: "Accommodation",
    alt: "Guest sitting area with a sofa and small table beside a turquoise curtain.",
    placement: "Accommodation introduction",
    position: "center",
    photographyStatus: "owner-authorized",
  },
  executiveSittingArea: {
    path: publicAssetPath("/images/rooms/executive-suite-sitting-area.jpg"),
    category: "Accommodation",
    alt: "Executive Suite sitting area with a sofa, television and coffee table.",
    placement: "Accommodation introduction",
    position: "center",
    photographyStatus: "owner-authorized",
  },
  fineDining: {
    path: publicAssetPath("/images/dining/dining-guests-eos-r-4309.jpg"),
    category: "Fine Dining",
    alt: "Three guests seated together at a table inside the lodge restaurant.",
    placement: "Dining introduction",
    position: "center",
    photographyStatus: "owner-authorized",
    marketingCopy: {
      category: "Fine Dining",
      headline: "A Table Made for Togetherness.",
      supporting: "Settle in, share good company and enjoy time around the table.",
    },
  },
  diningRoomBlueSeating: {
    path: publicAssetPath("/images/dining/dining-room-red-seating-img-0175.jpg"),
    category: "Fine Dining",
    alt: "Dining tables with blue upholstered chairs in a bright room.",
    placement: "Dining introduction",
    position: "center",
    photographyStatus: "owner-authorized",
    marketingCopy: {
      category: "Fine Dining",
      headline: "Gather Around Something Special.",
      supporting: "A welcoming setting for meals, conversation and lingering a little longer.",
    },
  },
  diningRoomRedSeating: {
    path: publicAssetPath("/images/dining/dining-room-blue-seating-eos-r-4266.jpg"),
    category: "Fine Dining",
    alt: "Dining tables surrounded by bright red chairs.",
    placement: "Dining introduction",
    position: "center",
    photographyStatus: "owner-authorized",
    marketingCopy: {
      category: "Fine Dining",
      headline: "Make Every Meal a Moment.",
      supporting: "Take your time in a relaxed room made for easy conversation.",
    },
  },
  diningBuffetChapati: {
    path: publicAssetPath("/images/dining/dining-buffet-chapati-img-7586.jpg"),
    category: "Fine Dining",
    alt: "Chapati arranged in buffet trays.",
    placement: "Dining introduction",
    position: "center",
    photographyStatus: "owner-authorized",
    marketingCopy: {
      category: "Fine Dining",
      headline: "Take Your Time. Savour the Moment.",
      supporting: "Slow down, settle in and enjoy a meal at your own pace.",
    },
  },
  clubHouse: {
    path: publicAssetPath("/images/dining/club-house-bar-img-0178.jpg"),
    category: "Club House",
    alt: "Shelves of bottled drinks behind the lodge bar.",
    placement: "Dining introduction",
    position: "center",
    photographyStatus: "owner-authorized",
    marketingCopy: {
      category: "Club House",
      headline: "Pause and Settle In.",
      supporting: "Make the Club House your place to pause and enjoy a change of pace.",
    },
  },
  clubHouseDiningRoom: {
    path: publicAssetPath("/images/dining/club-house-dining-room-eos-r-4370.jpg"),
    category: "Club House",
    alt: "Dining tables and chairs in the Club House beside the bar.",
    placement: "Dining introduction",
    position: "center",
    photographyStatus: "owner-authorized",
    marketingCopy: {
      category: "Club House",
      headline: "A Comfortable Place to Connect.",
      supporting: "Find room to gather and enjoy unhurried conversation.",
    },
  },
  clubHouseBilliards: {
    path: publicAssetPath("/images/dining/club-house-billiards-eos-r-4420.jpg"),
    category: "Club House",
    alt: "Billiards tables arranged inside a lounge.",
    placement: "Dining introduction",
    position: "center",
    photographyStatus: "owner-authorized",
    marketingCopy: {
      category: "Club House",
      headline: "A Little Friendly Competition.",
      supporting: "Enjoy a leisurely game together at the Club House.",
    },
  },
  conference: {
    path: publicAssetPath("/images/Conference Hall.jpg"),
    category: "Conference Hall",
    alt: "Modern conference room arranged with tables and chairs.",
    placement: "Conference and events",
    position: "center",
    photographyStatus: "reference",
  },
  gardenEvents: {
    path: publicAssetPath("/images/Garden Events.jpg"),
    category: "Garden Events",
    alt: "White ceremony chairs arranged along a garden aisle.",
    placement: "Conference and events",
    position: "center",
    photographyStatus: "reference",
  },
  ziplining: {
    path: publicAssetPath("/images/rooms/ziplining.jpeg"),
    category: "Ziplining",
    alt: "Participant suspended from a zipline in a wooded setting.",
    placement: "Experience",
    position: "center",
    photographyStatus: "owner-authorized",
  },
  teamBuilding: {
    path: publicAssetPath("/images/rooms/team building .jpeg"),
    category: "Team Building Activities",
    alt: "Participants navigating a suspended ropes course among trees.",
    placement: "Experience",
    position: "center",
    photographyStatus: "owner-authorized",
  },
  teamBuildingRopeNet: {
    path: publicAssetPath("/images/rooms/outdoor event.jpeg"),
    category: "Team Building Activities",
    alt: "Participant climbing through a rope obstacle while wearing safety gear.",
    placement: "Gallery",
    position: "center",
    photographyStatus: "owner-authorized",
  },
  teamBuildingBadminton: {
    path: publicAssetPath("/images/rooms/team building 1.jpeg"),
    category: "Team Building Activities",
    alt: "Player holding a racket on a lawn beside an outdoor net.",
    placement: "Gallery",
    position: "center",
    photographyStatus: "owner-authorized",
  },
  swimmingPool: {
    path: publicAssetPath("/images/rooms/swimming pool.jpeg"),
    category: "Swimming Pool",
    alt: "Outdoor swimming pool with curved steps, loungers and umbrellas on the garden deck.",
    placement: "Experience",
    position: "center",
    photographyStatus: "owner-authorized",
  },
  bonfire: {
    path: publicAssetPath("/images/Bonfire.jpg"),
    category: "Bonfire",
    alt: "Outdoor bonfire with lanterns and dining tables at dusk.",
    placement: "Experience",
    position: "center",
    photographyStatus: "reference",
  },
  massage: {
    path: publicAssetPath("/images/rooms/massage.jpeg"),
    category: "Massage & Sauna",
    alt: "Guest receiving a hot-stone massage on a treatment bed.",
    placement: "Wellness",
    position: "center",
    photographyStatus: "owner-authorized",
  },
  gym: {
    path: publicAssetPath("/images/Gym & Wellness Centre.jpg"),
    category: "Gym & Wellness Centre",
    alt: "Modern fitness room with treadmills and exercise bikes.",
    placement: "Wellness",
    position: "center",
    photographyStatus: "reference",
  },
} satisfies Record<string, ImageAsset>;

export const roomIconAssets = {
  bed: {
    path: publicAssetPath("/images/room-icons/bed-icon.png"),
    width: 48,
    height: 37,
  },
  guest: {
    path: publicAssetPath("/images/room-icons/guest-icon.png"),
    width: 42,
    height: 49,
  },
  lift: {
    path: publicAssetPath("/images/room-icons/key-icon.png"),
    width: 52,
    height: 53,
  },
  wifi: {
    path: publicAssetPath("/images/room-icons/wifi-icon.png"),
    width: 128,
    height: 104,
  },
};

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
  imageAssets.teamBuildingRopeNet,
  imageAssets.teamBuildingBadminton,
] satisfies ImageAsset[];
