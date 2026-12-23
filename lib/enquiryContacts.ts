const telephoneDisplay = "+254 704 939 052";
const email = "info@hiddentreasurelodge.co.ke";

export const enquiryContacts = {
  telephoneDisplay,
  telephoneHref: `tel:${telephoneDisplay.replace(/\s/g, "")}`,
  email,
  location: "Chuka, Tharaka Nithi, Kenya",
  whatsappInternationalDigits: "254703284301",
  whatsappDisplayNumber: "0703284301",
} as const;
