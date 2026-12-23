const telephoneDisplay = "+254 704 939 052";
const email = "info@hiddentreasurelodge.co.ke";
const googleMapsCoordinates = "-0.3041648,37.6616196";

export const enquiryContacts = {
  telephoneDisplay,
  telephoneHref: `tel:${telephoneDisplay.replace(/\s/g, "")}`,
  email,
  location: "Chuka, Tharaka Nithi, Kenya",
  address: "Meru–Nairobi Highway, Giampampo, Chuka, Tharaka Nithi, Kenya",
  locationGuidance: "Approximately 2 km past Chuka University",
  googleMapsLocationUrl: "https://maps.app.goo.gl/qdioqrQivQ5GXnTb6?g_st=iw",
  googleMapsDirectionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(googleMapsCoordinates)}&travelmode=driving`,
  googleMapsEmbedUrl: `https://www.google.com/maps/embed?origin=mfe&pb=!1m3!2m1!1s${googleMapsCoordinates}!6i17`,
  whatsappInternationalDigits: "254703284301",
  whatsappDisplayNumber: "0703284301",
} as const;
