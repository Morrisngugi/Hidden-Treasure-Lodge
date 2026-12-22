import { enquiryContacts } from "@/lib/enquiryContacts";
import { formatGuestCapacity } from "@/lib/roomCategories";

export type EnquiryMessageDetails = {
  guestName: string;
  phone: string;
  email: string;
  accommodation: string;
  selectedOption: string;
  rateAmount: string;
  maxGuestsPerRoom: number;
  checkIn: string;
  checkOut: string;
  numberOfNights: number;
  guests: number;
  numberOfRooms: number;
  additionalRequests: string;
};

export function calculateTotalAccommodationPerNight(
  rateAmount: string,
  numberOfRooms: number,
) {
  const rateInKes = Number(rateAmount.replace(/,/g, ""));
  if (
    !Number.isSafeInteger(rateInKes) ||
    rateInKes < 0 ||
    !Number.isSafeInteger(numberOfRooms) ||
    numberOfRooms < 1
  ) {
    throw new RangeError("A valid nightly rate and room count are required.");
  }

  const total = BigInt(rateInKes) * BigInt(numberOfRooms);
  return new Intl.NumberFormat("en-KE", {
    maximumFractionDigits: 0,
  }).format(total);
}

function encodeUriComponent(value: string) {
  return encodeURIComponent(value).replace(/[!'()*]/g, (character) => {
    return `%${character.charCodeAt(0).toString(16).toUpperCase()}`;
  });
}

export function calculateNumberOfNights(
  checkIn: string,
  checkOut: string,
): number | null {
  const checkInTime = Date.parse(`${checkIn}T00:00:00Z`);
  const checkOutTime = Date.parse(`${checkOut}T00:00:00Z`);

  if (
    !Number.isFinite(checkInTime) ||
    !Number.isFinite(checkOutTime) ||
    checkOutTime <= checkInTime
  ) {
    return null;
  }

  return (checkOutTime - checkInTime) / 86_400_000;
}

export function generateEnquiryMessage(details: EnquiryMessageDetails) {
  const phone = details.phone.trim();
  const additionalRequests = details.additionalRequests
    .trim()
    .replace(/\r\n?|\n/g, "\r\n");

  return [
    "Hello Hidden Treasure Lodge,",
    "",
    "I would like to enquire about accommodation.",
    "",
    `Guest name: ${details.guestName.trim()}`,
    ...(phone ? [`Phone: ${phone}`] : []),
    `Email: ${details.email.trim()}`,
    "",
    `Accommodation: ${details.accommodation}`,
    `Selected option: ${details.selectedOption}`,
    `Rate per room: KSh ${details.rateAmount} per night`,
    `Maximum capacity per room: ${formatGuestCapacity(details.maxGuestsPerRoom)}`,
    "",
    `Check-in: ${details.checkIn}`,
    `Check-out: ${details.checkOut}`,
    `Number of nights: ${details.numberOfNights}`,
    `Number of guests: ${details.guests}`,
    `Number of rooms requested: ${details.numberOfRooms}`,
    `Total accommodation cost per night across all rooms: KSh ${calculateTotalAccommodationPerNight(details.rateAmount, details.numberOfRooms)}`,
    ...(additionalRequests
      ? [`Additional requests: ${additionalRequests}`]
      : []),
    "",
    "This is the per-night accommodation total for all rooms, not the full cost of the stay.",
    "",
    "Please confirm availability and advise on the next steps.",
    "",
    "Thank you.",
  ].join("\r\n");
}

export function createEnquiryContactLinks(details: EnquiryMessageDetails) {
  const message = generateEnquiryMessage(details);
  const subject = `Accommodation Enquiry – ${details.guestName.trim()}`;

  return {
    message,
    subject,
    emailHref: `mailto:${enquiryContacts.email}?subject=${encodeUriComponent(subject)}&body=${encodeUriComponent(message)}`,
    whatsappHref: `https://wa.me/${enquiryContacts.whatsappInternationalDigits}?text=${encodeUriComponent(message)}`,
  };
}
