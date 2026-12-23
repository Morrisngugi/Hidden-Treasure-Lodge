"use client";

import {
  useEffect,
  useState,
  type FormEvent,
  type MouseEvent,
} from "react";
import { enquiryContacts } from "@/lib/enquiryContacts";
import {
  calculateTotalAccommodationPerNight,
  calculateNumberOfNights,
  createEnquiryContactLinks,
} from "@/lib/enquiryMessage";
import { formatGuestCapacity, roomCategories } from "@/lib/roomCategories";

const roomOptions = roomCategories.flatMap((category) =>
  category.rates.map((rate) => ({
    ...rate,
    categoryTitle: category.title,
  })),
);

type FormValues = {
  checkIn: string;
  checkOut: string;
  guests: string;
  rateOptionId: string;
  name: string;
  email: string;
  phone: string;
  additionalRequests: string;
};

const initialValues: FormValues = {
  checkIn: "",
  checkOut: "",
  guests: "2",
  rateOptionId: "",
  name: "",
  email: "",
  phone: "",
  additionalRequests: "",
};

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

function getIncompleteStep(
  values: FormValues,
  selectedRate: (typeof roomOptions)[number] | undefined,
  roomsRequested: string,
  numberOfNights: number | null,
) {
  const guestCount = Number(values.guests);
  if (
    !values.checkIn ||
    !values.checkOut ||
    numberOfNights === null ||
    !Number.isSafeInteger(guestCount) ||
    guestCount < 1
  ) {
    return 1;
  }
  if (!selectedRate) return 2;
  const requestedRoomCount = Number(roomsRequested);
  const minimumRoomsRequired = Math.ceil(
    guestCount / selectedRate.maxGuestsPerRoom,
  );
  if (
    !Number.isSafeInteger(requestedRoomCount) ||
    requestedRoomCount < minimumRoomsRequired
  ) {
    return 1;
  }
  if (!values.name.trim() || !isValidEmail(values.email)) return 3;
  return null;
}

export function StayEnquiryForm() {
  const [step, setStep] = useState(1);
  const [values, setValues] = useState(initialValues);
  const [roomsRequested, setRoomsRequested] = useState("1");
  const [rateMessage, setRateMessage] = useState("");
  const [validationMessage, setValidationMessage] = useState("");

  useEffect(() => {
    const requestedRateId = new URLSearchParams(window.location.search).get("rate");
    if (!requestedRateId) return;

    const requestedRate = roomOptions.find((option) => option.id === requestedRateId);
    if (!requestedRate) {
      setRateMessage(
        "This accommodation option is unavailable. Please choose one of the options below.",
      );
      return;
    }

    setValues((current) => ({
      ...current,
      rateOptionId: requestedRate.id,
      guests:
        requestedRate.maxGuestsPerRoom === 1 ? "1" : current.guests,
    }));
  }, []);

  function updateValue(field: keyof FormValues, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
    if (field === "guests" || field === "rateOptionId") {
      setRoomsRequested("1");
    }
    setValidationMessage("");
    if (field === "rateOptionId") setRateMessage("");
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (step >= 4) return;

    if (step === 1 && calculateNumberOfNights(values.checkIn, values.checkOut) === null) {
      setValidationMessage("Check-out must be after check-in.");
      return;
    }

    if (step === 2 && !selectedRate) {
      setValidationMessage("Select an accommodation option to continue.");
      return;
    }

    if (step === 2 && selectedRate) {
      const guestCount = Number(values.guests);
      const minimumRoomsRequired = Math.ceil(
        guestCount / selectedRate.maxGuestsPerRoom,
      );
      const requestedRoomCount = Number(roomsRequested);

      if (
        !Number.isSafeInteger(requestedRoomCount) ||
        requestedRoomCount < minimumRoomsRequired
      ) {
        setStep(1);
        setValidationMessage(
          "Please update the number of rooms or guests before continuing.",
        );
        return;
      }
    }

    if (step === 3 && (!values.name.trim() || !isValidEmail(values.email))) {
      setValidationMessage("Enter your name and a valid email address to continue.");
      return;
    }

    setStep((current) => current + 1);
    setValidationMessage("");
  }

  function goBack() {
    setStep((current) => Math.max(1, current - 1));
    setValidationMessage("");
  }

  const selectedRate = roomOptions.find(
    (option) => option.id === values.rateOptionId,
  );
  const numberOfNights = calculateNumberOfNights(
    values.checkIn,
    values.checkOut,
  );
  const guestCount = Number(values.guests);
  const requestedRoomCount = Number(roomsRequested);
  const minimumRoomsRequired =
    selectedRate && Number.isSafeInteger(guestCount) && guestCount >= 1
      ? Math.ceil(guestCount / selectedRate.maxGuestsPerRoom)
      : null;
  const isRoomCountBelowMinimum =
    minimumRoomsRequired !== null &&
    (!Number.isSafeInteger(requestedRoomCount) ||
      requestedRoomCount < minimumRoomsRequired);
  const incompleteStep = getIncompleteStep(
    values,
    selectedRate,
    roomsRequested,
    numberOfNights,
  );
  const contactLinks =
    incompleteStep === null &&
    selectedRate &&
    numberOfNights !== null &&
    minimumRoomsRequired !== null
      ? createEnquiryContactLinks({
          guestName: values.name,
          phone: values.phone,
          email: values.email,
          accommodation: selectedRate.categoryTitle,
          selectedOption: selectedRate.label,
          rateAmount: selectedRate.amount,
          maxGuestsPerRoom: selectedRate.maxGuestsPerRoom,
          checkIn: values.checkIn,
          checkOut: values.checkOut,
          numberOfNights,
          guests: guestCount,
          numberOfRooms: requestedRoomCount,
          additionalRequests: values.additionalRequests,
        })
      : null;

  function handleContactClick(event: MouseEvent<HTMLAnchorElement>) {
    if (incompleteStep === null) return;

    event.preventDefault();
    setStep(incompleteStep);
    setValidationMessage(
      "Please complete the required enquiry details before continuing.",
    );
  }

  return (
    <section
      id="stay-enquiry"
      aria-labelledby="stay-enquiry-title"
      className="bg-cream px-5 py-20 sm:px-8 sm:py-28"
    >
      <div className="mx-auto grid max-w-[1320px] gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-goldContrast">
            Stay enquiry
          </p>
          <h2
            id="stay-enquiry-title"
            className="mt-5 font-serif text-4xl leading-[1.05] text-ink sm:text-5xl"
          >
            Enquire about your stay.
          </h2>
          <p className="mt-6 text-base leading-7 text-stone">
            Complete the four steps to prepare a message for email or WhatsApp, then review and
            send it yourself. This form does not check live availability or take payment; the
            lodge will confirm availability and booking details in its reply.
          </p>

          <ol className="mt-8 grid gap-3 text-sm" aria-label="Enquiry progress">
            {[
              "Availability enquiry",
              "Room selection",
              "Guest details",
              "Review & contact",
            ].map((label, index) => (
              <li
                key={label}
                className={`flex items-center gap-3 ${
                  step === index + 1 ? "font-semibold text-ink" : "text-stone"
                }`}
              >
                <span
                  className={`flex h-7 w-7 items-center justify-center rounded-full border text-xs ${
                    step === index + 1
                      ? "border-gold bg-gold text-ink"
                      : "border-ink/20 text-stone"
                  }`}
                >
                  {index + 1}
                </span>
                {label}
              </li>
            ))}
          </ol>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-[16px] border border-ink/10 bg-white p-6 shadow-quiet sm:p-8"
        >
          {step === 1 ? (
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-goldContrast">
                Step 1 · Availability enquiry
              </p>
              <h3 className="mt-3 font-serif text-3xl text-ink">Choose preferred dates</h3>
              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <label className="text-sm font-semibold text-ink">
                  Preferred check-in
                  <input
                    name="check-in"
                    type="date"
                    required
                    value={values.checkIn}
                    onChange={(event) => updateValue("checkIn", event.target.value)}
                    className="mt-2 w-full rounded-[8px] border border-ink/20 px-4 py-3 text-base font-normal text-ink"
                  />
                </label>
                <label className="text-sm font-semibold text-ink">
                  Preferred check-out
                  <input
                    name="check-out"
                    type="date"
                    required
                    min={values.checkIn || undefined}
                    value={values.checkOut}
                    onChange={(event) => updateValue("checkOut", event.target.value)}
                    className="mt-2 w-full rounded-[8px] border border-ink/20 px-4 py-3 text-base font-normal text-ink"
                  />
                </label>
              </div>
              <label className="mt-5 block text-sm font-semibold text-ink">
                Guests
                <input
                  name="guests"
                  type="number"
                  min="1"
                  step="1"
                  required
                  value={values.guests}
                  onChange={(event) => updateValue("guests", event.target.value)}
                  aria-describedby={
                    selectedRate && minimumRoomsRequired !== null
                      ? "occupancy-guidance"
                      : undefined
                  }
                  className="mt-2 w-full rounded-[8px] border border-ink/20 px-4 py-3 text-base font-normal text-ink"
                />
              </label>
              {selectedRate && minimumRoomsRequired !== null ? (
                <div className="mt-4 rounded-[10px] border border-gold/50 bg-cream p-4">
                  {minimumRoomsRequired > 1 ? (
                    <p
                      id="occupancy-guidance"
                      role="alert"
                      className="text-sm leading-6 text-ink"
                    >
                      This option accommodates up to{" "}
                      <strong>
                        {formatGuestCapacity(selectedRate.maxGuestsPerRoom)} per room.
                      </strong>
                      {" "}For <strong>{guestCount} guests</strong>, request at least{" "}
                      <strong>{minimumRoomsRequired} rooms</strong> or adjust your guest count.
                    </p>
                  ) : (
                    <p
                      id="occupancy-guidance"
                      className="text-sm leading-6 text-ink"
                    >
                      This option accommodates up to{" "}
                      {formatGuestCapacity(selectedRate.maxGuestsPerRoom)} per room.
                    </p>
                  )}
                  <label className="mt-4 block text-sm font-semibold text-ink">
                    Number of rooms requested
                    <input
                      name="rooms-requested"
                      type="number"
                      min="1"
                      step="1"
                      required
                      value={roomsRequested}
                      onChange={(event) => {
                        setRoomsRequested(event.target.value);
                        setValidationMessage("");
                      }}
                      aria-describedby="occupancy-guidance"
                      aria-invalid={isRoomCountBelowMinimum || undefined}
                      className="mt-2 w-full rounded-[8px] border border-ink/20 px-4 py-3 text-base font-normal text-ink"
                    />
                  </label>
                  {minimumRoomsRequired > 1 &&
                  isRoomCountBelowMinimum ? (
                    <p className="mt-3 text-sm font-semibold text-ink">
                      Enter at least {minimumRoomsRequired} rooms to accommodate{" "}
                      {guestCount} guests.
                    </p>
                  ) : minimumRoomsRequired > 1 ? (
                    <p className="mt-3 text-sm text-stone">
                      Your request for {requestedRoomCount} rooms meets the minimum
                      allocation for {guestCount} guests.
                    </p>
                  ) : null}
                </div>
              ) : null}
              {rateMessage ? (
                <p role="alert" className="mt-5 text-sm font-semibold text-ink">
                  {rateMessage}
                </p>
              ) : null}
              {selectedRate ? (
                <p className="mt-5 rounded-[10px] border border-gold/50 bg-cream p-4 text-sm leading-6 text-ink">
                  Selected option: {selectedRate.categoryTitle} · {selectedRate.label} · KSh{" "}
                  {selectedRate.amount} per room per night · maximum{" "}
                  {formatGuestCapacity(selectedRate.maxGuestsPerRoom)} per room.
                </p>
              ) : null}
            </div>
          ) : null}

          {step === 2 ? (
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-goldContrast">
                Step 2 · Room selection
              </p>
              <h3 className="mt-3 font-serif text-3xl text-ink">
                Choose accommodation and rate
              </h3>
              <fieldset className="mt-6 grid gap-3">
                <legend className="sr-only">Accommodation rate option</legend>
                {roomOptions.map((option) => (
                  <label
                    key={option.id}
                    className={`flex cursor-pointer items-center gap-3 rounded-[10px] border p-4 ${
                      values.rateOptionId === option.id
                        ? "border-gold bg-cream"
                        : "border-ink/15"
                    }`}
                  >
                    <input
                      type="radio"
                      name="rate-option"
                      value={option.id}
                      required
                      checked={values.rateOptionId === option.id}
                      onChange={(event) =>
                        updateValue("rateOptionId", event.target.value)
                      }
                    />
                    <span className="flex flex-col gap-1">
                      <span className="font-semibold text-ink">
                        {option.categoryTitle} · {option.label}
                      </span>
                      <span className="text-sm text-stone">
                        KSh {option.amount} per room per night · maximum{" "}
                        {formatGuestCapacity(option.maxGuestsPerRoom)} per room
                      </span>
                    </span>
                  </label>
                ))}
              </fieldset>
              {selectedRate && minimumRoomsRequired !== null ? (
                <p className="mt-5 rounded-[10px] border border-gold/50 bg-cream p-4 text-sm leading-6 text-ink">
                  For {guestCount} guests, request at least {minimumRoomsRequired}{" "}
                  {minimumRoomsRequired === 1 ? "room" : "rooms"} at this option’s
                  capacity of {formatGuestCapacity(selectedRate.maxGuestsPerRoom)} per
                  room. Currently requested:{" "}
                  {Number.isSafeInteger(requestedRoomCount)
                    ? `${requestedRoomCount} ${
                        requestedRoomCount === 1 ? "room" : "rooms"
                      }`
                    : "Not specified"}
                  .
                </p>
              ) : null}
              <p className="mt-5 text-sm leading-6 text-stone">
                This is an enquiry only. The lodge will confirm availability after receiving your message.
              </p>
            </div>
          ) : null}

          {step === 3 ? (
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-goldContrast">
                Step 3 · Guest details
              </p>
              <h3 className="mt-3 font-serif text-3xl text-ink">Tell us how to contact you</h3>
              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <label className="text-sm font-semibold text-ink">
                  Name
                  <input
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    value={values.name}
                    onChange={(event) => updateValue("name", event.target.value)}
                    className="mt-2 w-full rounded-[8px] border border-ink/20 px-4 py-3 text-base font-normal text-ink"
                  />
                </label>
                <label className="text-sm font-semibold text-ink">
                  Email
                  <input
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    value={values.email}
                    onChange={(event) => updateValue("email", event.target.value)}
                    className="mt-2 w-full rounded-[8px] border border-ink/20 px-4 py-3 text-base font-normal text-ink"
                  />
                </label>
              </div>
              <label className="mt-5 block text-sm font-semibold text-ink">
                Phone <span className="font-normal text-stone">(optional)</span>
                <input
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  value={values.phone}
                  onChange={(event) => updateValue("phone", event.target.value)}
                  className="mt-2 w-full rounded-[8px] border border-ink/20 px-4 py-3 text-base font-normal text-ink"
                />
              </label>
              <label className="mt-5 block text-sm font-semibold text-ink">
                Additional requests
                <textarea
                  name="additional-requests"
                  rows={4}
                  value={values.additionalRequests}
                  onChange={(event) =>
                    updateValue("additionalRequests", event.target.value)
                  }
                  className="mt-2 w-full rounded-[8px] border border-ink/20 px-4 py-3 text-base font-normal text-ink"
                />
              </label>
            </div>
          ) : null}

          {step === 4 ? (
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-goldContrast">
                Step 4 · Review & contact
              </p>
              <h3 className="mt-3 font-serif text-3xl text-ink">
                Review your enquiry details
              </h3>
              <dl className="mt-6 grid gap-4 text-sm">
                <div className="border-b border-ink/10 pb-4">
                  <dt className="text-stone">Preferred dates</dt>
                  <dd className="mt-1 font-semibold text-ink">
                    {values.checkIn || "Not specified"} → {values.checkOut || "Not specified"}
                  </dd>
                </div>
                <div className="border-b border-ink/10 pb-4">
                  <dt className="text-stone">Number of nights</dt>
                  <dd className="mt-1 font-semibold text-ink">
                    {numberOfNights ?? "—"}
                  </dd>
                </div>
                <div className="border-b border-ink/10 pb-4">
                  <dt className="text-stone">Number of guests</dt>
                  <dd className="mt-1 font-semibold text-ink">{values.guests}</dd>
                </div>
                <div className="border-b border-ink/10 pb-4">
                  <dt className="text-stone">Accommodation option and rate</dt>
                  <dd className="mt-1 font-semibold text-ink">
                    {selectedRate
                      ? `${selectedRate.categoryTitle} · ${selectedRate.label}`
                      : "Not selected"}
                    {selectedRate ? (
                      <>
                        <span className="block">
                          Rate per room: KSh {selectedRate.amount} per night
                        </span>
                        <span className="block">
                          Maximum capacity:{" "}
                          {formatGuestCapacity(selectedRate.maxGuestsPerRoom)} per room
                        </span>
                      </>
                    ) : null}
                  </dd>
                </div>
                <div className="border-b border-ink/10 pb-4">
                  <dt className="text-stone">Number of rooms requested</dt>
                  <dd className="mt-1 font-semibold text-ink">
                    {Number.isSafeInteger(requestedRoomCount)
                      ? requestedRoomCount
                      : "Not specified"}
                  </dd>
                </div>
                <div className="border-b border-ink/10 pb-4">
                  <dt className="text-stone">
                    Total accommodation cost per night
                  </dt>
                  <dd className="mt-1 font-semibold text-ink">
                    {selectedRate && Number.isSafeInteger(requestedRoomCount)
                      ? `KSh ${calculateTotalAccommodationPerNight(
                          selectedRate.amount,
                          requestedRoomCount,
                        )}`
                      : "—"}
                  </dd>
                </div>
                <div className="border-b border-ink/10 pb-4">
                  <dt className="text-stone">Guest name</dt>
                  <dd className="mt-1 font-semibold text-ink">{values.name}</dd>
                </div>
                {values.phone.trim() ? (
                  <div className="border-b border-ink/10 pb-4">
                    <dt className="text-stone">Phone</dt>
                    <dd className="mt-1 font-semibold text-ink">{values.phone}</dd>
                  </div>
                ) : null}
                <div className="border-b border-ink/10 pb-4">
                  <dt className="text-stone">Email</dt>
                  <dd className="mt-1 font-semibold text-ink">{values.email}</dd>
                </div>
                {values.additionalRequests.trim() ? (
                  <div>
                    <dt className="text-stone">Additional requests</dt>
                    <dd className="mt-1 whitespace-pre-wrap font-semibold text-ink">
                      {values.additionalRequests}
                    </dd>
                  </div>
                ) : null}
              </dl>
              <p className="mt-5 text-xs leading-5 text-stone">
                This is the total per night for all rooms, not the full cost of your stay.
              </p>
              <div className="mt-6 rounded-[12px] border-l-2 border-gold bg-cream p-5">
                <p className="text-sm leading-6 text-stone">
                  Choose email or WhatsApp to open a prefilled message. Review and send it yourself;
                  the lodge will confirm availability when it responds.
                </p>
                {contactLinks ? (
                  <>
                    <div className="mt-5 flex flex-col gap-8 lg:flex-row lg:gap-12">
                      <a
                        href={contactLinks.emailHref}
                        onClick={handleContactClick}
                        className="rounded-[10px] bg-ink px-6 py-4 text-center text-xs font-bold uppercase tracking-[0.12em] text-white transition hover:bg-stone"
                      >
                        Open email
                      </a>
                      <a
                        href={contactLinks.whatsappHref}
                        onClick={handleContactClick}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-[10px] bg-[#218c58] px-6 py-4 text-center text-xs font-bold uppercase tracking-[0.12em] text-white transition hover:bg-[#176b42]"
                      >
                        Open WhatsApp
                      </a>
                    </div>
                    <p className="mt-4 text-xs leading-5 text-stone">
                      Call:{" "}
                      <a
                        href={enquiryContacts.telephoneHref}
                        className="underline underline-offset-2"
                      >
                        {enquiryContacts.telephoneDisplay}
                      </a>{" "}
                      · Email:{" "}
                      <a
                        href={`mailto:${enquiryContacts.email}`}
                        className="break-words underline underline-offset-2"
                      >
                        {enquiryContacts.email}
                      </a>{" "}
                      · WhatsApp:{" "}
                      {enquiryContacts.whatsappDisplayNumber}
                    </p>
                  </>
                ) : (
                  <p role="alert" className="mt-4 text-sm font-semibold text-ink">
                    Complete all required details before choosing a contact option.
                  </p>
                )}
              </div>
            </div>
          ) : null}

          {validationMessage ? (
            <p role="alert" className="mt-5 text-sm font-semibold text-ink">
              {validationMessage}
            </p>
          ) : null}

          <div className="mt-10 flex flex-col gap-6 sm:flex-row sm:items-center">
            {step > 1 ? (
              <button
                type="button"
                onClick={goBack}
                className="rounded-[10px] border-2 border-ink/20 px-7 py-4 text-xs font-bold uppercase tracking-[0.16em] text-ink"
              >
                Back
              </button>
            ) : null}
            {step < 4 ? (
              <button
                type="submit"
                className="rounded-[10px] bg-ink px-7 py-4 text-xs font-bold uppercase tracking-[0.16em] text-white transition hover:bg-stone"
              >
                Continue
              </button>
            ) : null}
          </div>
        </form>
      </div>
    </section>
  );
}
