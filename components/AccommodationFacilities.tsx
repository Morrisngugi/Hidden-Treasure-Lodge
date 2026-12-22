import Image from "next/image";
import { roomIconAssets } from "@/lib/images";

export type FacilityIconName =
  | "wifi"
  | "lift"
  | "pool"
  | "parking"
  | "airConditioning"
  | "premiumTvChannels"
  | "television"
  | "towels"
  | "bottledWater"
  | "wakeUpCalls"
  | "nonSmoking"
  | "housekeeping"
  | "roomService";

type FacilityGroup = {
  title: string;
  items: { label: string; icon: FacilityIconName; note?: string }[];
};

const facilityGroups: FacilityGroup[] = [
  {
    title: "In every room",
    items: [
      { label: "Television", icon: "television" },
      { label: "Complimentary Wi-Fi", icon: "wifi" },
    ],
  },
  {
    title: "Additional amenities",
    items: [
      { label: "Air conditioning", icon: "airConditioning" },
      { label: "Premium TV channels", icon: "premiumTvChannels" },
      { label: "Towels", icon: "towels" },
      { label: "Bottled water", icon: "bottledWater" },
      { label: "Non-smoking rooms", icon: "nonSmoking" },
    ],
  },
  {
    title: "Property facilities",
    items: [
      {
        label: "Lift access",
        icon: "lift",
        note: "Not available at the Cottages",
      },
      { label: "Swimming pool", icon: "pool" },
      { label: "Parking", icon: "parking" },
    ],
  },
  {
    title: "Guest services",
    items: [
      { label: "Wake-up calls", icon: "wakeUpCalls" },
      { label: "Housekeeping", icon: "housekeeping" },
      { label: "Room service", icon: "roomService" },
    ],
  },
];

export function FacilityIcon({ name }: { name: FacilityIconName }) {
  if (name === "wifi") {
    return (
      <Image
        src={roomIconAssets.wifi.path}
        alt=""
        aria-hidden="true"
        width={roomIconAssets.wifi.width}
        height={roomIconAssets.wifi.height}
        className="h-[18px] w-auto object-contain"
      />
    );
  }

  if (name === "lift") {
    return (
      <Image
        src={roomIconAssets.lift.path}
        alt=""
        aria-hidden="true"
        width={roomIconAssets.lift.width}
        height={roomIconAssets.lift.height}
        className="h-5 w-auto object-contain"
      />
    );
  }

  if (name === "airConditioning") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-5 w-5"
      >
        <rect x="3.5" y="4.5" width="17" height="10" rx="2" />
        <path d="M7 8h10M7 11h10M8 18l-1 2m5-2v2m5-2 1 2" />
      </svg>
    );
  }

  if (name === "premiumTvChannels") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-5 w-5"
      >
        <rect x="3.5" y="5" width="17" height="12" rx="1.5" />
        <path d="m8 2 4 3 4-3m-4 15v4m-4 0h8m0-12 .5 1.2 1.3.5-1.3.5-.5 1.3-.5-1.3-1.3-.5 1.3-.5L12 9Z" />
      </svg>
    );
  }

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5"
    >
      {name === "pool" && (
        <>
          <path d="M4 5v8m5-8v8m5-8v8m5-8v8" />
          <path d="M3 16c2.25-2 4.5-2 6.75 0s4.5 2 6.75 0 4.5-2 6.5 0" />
          <path d="M3 20c2.25-2 4.5-2 6.75 0s4.5 2 6.75 0 4.5-2 6.5 0" />
        </>
      )}
      {name === "parking" && (
        <>
          <rect x="3.5" y="3.5" width="17" height="17" rx="4" />
          <path d="M9 18V6h4a3 3 0 0 1 0 6H9" />
        </>
      )}
      {name === "television" && (
        <>
          <rect x="3.5" y="5" width="17" height="12" rx="1.5" />
          <path d="m8 2 4 3 4-3m-4 15v4m-4 0h8" />
        </>
      )}
      {name === "towels" && (
        <>
          <path d="M4 7h16v12H4zM4 11h16M8 7v4m8 0v8" />
          <path d="M7 4h13" />
        </>
      )}
      {name === "bottledWater" && (
        <>
          <path d="M9 3h6v3l2 2v12a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V8l2-2V3Z" />
          <path d="M9 6h6m-8 7h10" />
        </>
      )}
      {name === "wakeUpCalls" && (
        <>
          <circle cx="12" cy="13" r="7" />
          <path d="M12 9v4l3 2M5 4 3 6m16-2 2 2M9 3h6" />
        </>
      )}
      {name === "nonSmoking" && (
        <>
          <circle cx="12" cy="12" r="9" />
          <path d="M7 14h10m-9-3V9m3 2V9m-6 10 14-14" />
        </>
      )}
      {name === "housekeeping" && (
        <>
          <path d="M7 8h9v12H7zM9 8V5h5l2 3m-6-3V3h4" />
          <path d="m19 4 .5 1.5L21 6l-1.5.5L19 8l-.5-1.5L17 6l1.5-.5L19 4Z" />
        </>
      )}
      {name === "roomService" && (
        <>
          <path d="M4 18h16M6 18a6 6 0 0 1 12 0m-6-6V9m-2 0a2 2 0 1 1 4 0" />
          <path d="M3 21h18" />
        </>
      )}
    </svg>
  );
}

export function AccommodationFacilities() {
  return (
    <section
      aria-labelledby="accommodation-facilities-heading"
      className="rounded-[16px] border border-ink/10 bg-cream p-6 sm:p-8"
    >
      <div className="max-w-2xl">
        <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-gold">
          Amenities & services
        </p>
        <h3
          id="accommodation-facilities-heading"
          className="mt-3 font-serif text-3xl text-ink"
        >
          Facilities for your stay
        </h3>
        <p className="mt-3 text-sm leading-6 text-stone">
          Every room includes a television and complimentary Wi-Fi. Additional amenities,
          property facilities and guest services are listed below.
        </p>
      </div>

      <div className="mt-7 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {facilityGroups.map((group) => (
          <div
            key={group.title}
            className="rounded-[12px] border border-ink/10 bg-white p-5"
          >
            <h4 className="font-serif text-xl text-ink">{group.title}</h4>
            <ul className="mt-4 grid gap-3">
              {group.items.map((item) => (
                <li key={item.label} className="flex items-center gap-3 text-sm text-stone">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-ink/10 text-ink">
                    <FacilityIcon name={item.icon} />
                  </span>
                  <span>
                    <span className="block">{item.label}</span>
                    {item.note ? (
                      <span className="mt-0.5 block text-xs text-stone">{item.note}</span>
                    ) : null}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
