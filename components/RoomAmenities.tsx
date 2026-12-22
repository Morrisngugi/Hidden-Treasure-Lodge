import { FacilityIcon } from "@/components/AccommodationFacilities";

const roomAmenities = [
  { label: "Television", icon: "television" },
  { label: "Complimentary Wi-Fi", icon: "wifi" },
] as const;

export function RoomAmenities() {
  return (
    <ul
      aria-label="Available in every room"
      className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-xs text-stone"
    >
      {roomAmenities.map((amenity) => (
        <li key={amenity.label} className="flex items-center gap-2">
          <span className="flex h-5 w-5 items-center justify-center text-ink">
            <FacilityIcon name={amenity.icon} />
          </span>
          <span>{amenity.label}</span>
        </li>
      ))}
    </ul>
  );
}
