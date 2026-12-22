import { enquiryContacts } from "@/lib/enquiryContacts";

export type EnquiryMessageDetails = {
  guestName: string;
  phone: string;
  email: string;
  accommodation: string;
  selectedOption: string;
  rateAmount: string;
  checkIn: string;
  checkOut: string;
  numberOfNights: number;
  guests: string;
  additionalRequests: string;
};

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
    `Rate: KSh ${details.rateAmount} per night`,
    "",
    `Check-in: ${details.checkIn}`,
    `Check-out: ${details.checkOut}`,
    `Number of nights: ${details.numberOfNights}`,
    `Number of guests: ${details.guests}`,
    ...(additionalRequests
      ? [`Additional requests: ${additionalRequests}`]
      : []),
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
