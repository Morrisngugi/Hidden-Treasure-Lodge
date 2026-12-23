import { publicAssetPath } from "@/lib/publicAssetPath";

export type ImageCategory =
  | "Accommodation"
  | "Conference Hall"
  | "Fine Dining"
  | "Club House"
  | "Garden Events"
  | "Events & Celebrations"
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
  photographyStatus:
    | "reference"
    | "owner-authorized"
    | "official-site-rights-unconfirmed";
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
    path: publicAssetPath("/images/official-site/IMG-20251226-WA0007.jpg"),
    category: "Nature View",
    alt: "Wooden footbridge crossing a stream toward a garden seating area.",
    placement: "Experience",
    position: "left bottom",
    photographyStatus: "official-site-rights-unconfirmed",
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
    marketingCopy: {
      category: "Cottages",
      headline: "A Kitchenette for Everyday Ease.",
      supporting: "A separate sink and counter bring a practical touch to your cottage stay.",
    },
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
    marketingCopy: {
      category: "Standard Room",
      headline: "A Room to Settle Into.",
      supporting: "A neatly made bed and open doorway set a calm tone for your stay.",
    },
  },
  standardRoomSecondPhoto: {
    path: publicAssetPath("/images/rooms/standard 1.jpeg"),
    category: "Accommodation",
    alt: "White bed with yellow cushions and a decorative towel arrangement.",
    placement: "Accommodation introduction",
    position: "center",
    photographyStatus: "owner-authorized",
    marketingCopy: {
      category: "Standard Room",
      headline: "Thoughtful Touches, Ready for You.",
      supporting: "Bright bedding and a towel detail make a welcoming first impression.",
    },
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
    marketingCopy: {
      category: "Deluxe Room",
      headline: "A Soft Place to Land.",
      supporting: "A neatly made bed and warm yellow accents create a calm welcome.",
    },
  },
  deluxeRoomSecondPhoto: {
    path: publicAssetPath("/images/rooms/durex 1.jpeg"),
    category: "Accommodation",
    alt: "Guest room with a white bed and turquoise curtains.",
    placement: "Accommodation introduction",
    position: "center",
    photographyStatus: "owner-authorized",
    marketingCopy: {
      category: "Deluxe Room",
      headline: "A Warm Welcome to Rest.",
      supporting: "Turquoise curtains and a neatly made bed make it easy to unwind.",
    },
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
    marketingCopy: {
      category: "Executive Suite",
      headline: "A Quiet Corner of Your Own.",
      supporting: "A sofa and small table offer a comfortable place to sit back.",
    },
  },
  executiveSittingArea: {
    path: publicAssetPath("/images/rooms/executive-suite-sitting-area.jpg"),
    category: "Accommodation",
    alt: "Executive Suite sitting area with a sofa, television and coffee table.",
    placement: "Accommodation introduction",
    position: "center",
    photographyStatus: "owner-authorized",
    marketingCopy: {
      category: "Executive Suite",
      headline: "Beyond the Bedroom.",
      supporting: "A sofa and coffee table make room to pause in the suite.",
    },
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
    path: publicAssetPath("/images/official-site/IMG_7557-scaled.jpg"),
    category: "Conference Hall",
    alt: "Conference hall arranged with white-clothed tables, cushioned chairs and bottled drinks by large windows.",
    placement: "Conference and events",
    position: "right center",
    photographyStatus: "official-site-rights-unconfirmed",
  },
  gardenEvents: {
    path: publicAssetPath(
      "/images/official-site/1000101021_65178736d261e58505350acb2cca5614-28_07_2025-20_40_06.jpg",
    ),
    category: "Garden Events",
    alt: "Outdoor wooden tables and chairs with parasols on a lawn amid dense greenery.",
    placement: "Conference and events",
    position: "center",
    photographyStatus: "official-site-rights-unconfirmed",
    marketingCopy: {
      category: "Garden Events",
      headline: "Take the Moment Outdoors.",
      supporting: "Settle beneath the parasols and enjoy time together in the garden.",
    },
  },
  eventCelebration: {
    path: publicAssetPath("/images/official-site/IMG-20251220-WA0005.jpg"),
    category: "Events & Celebrations",
    alt: "Indoor room set with rows of chairs in white and dark covers beneath a balloon arch.",
    placement: "Conference and events",
    position: "center 45%",
    photographyStatus: "official-site-rights-unconfirmed",
    marketingCopy: {
      category: "Events & Celebrations",
      headline: "A Room with a Sense of Occasion.",
      supporting: "A decorative arch and dressed chairs lend a celebratory touch to the room.",
    },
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
    path: publicAssetPath(
      "/images/official-site/490018919_662569436722576_3704965276814205325_n.jpg",
    ),
    category: "Bonfire",
    alt: "Lit outdoor firepit surrounded by low seating and tables at night.",
    placement: "Experience",
    position: "center",
    photographyStatus: "official-site-rights-unconfirmed",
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
  imageAssets.eventCelebration,
  imageAssets.massage,
  imageAssets.gym,
  imageAssets.ziplining,
  imageAssets.bonfire,
  imageAssets.clubHouse,
  imageAssets.teamBuildingRopeNet,
  imageAssets.teamBuildingBadminton,
] satisfies ImageAsset[];
