"use client";

import { FormEvent, useEffect, useState } from "react";
import { roomCategories } from "@/lib/roomCategories";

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
  message: string;
};

const initialValues: FormValues = {
  checkIn: "",
  checkOut: "",
  guests: "2",
  rateOptionId: "",
  name: "",
  email: "",
  phone: "",
  message: "",
};

export function StayEnquiryForm() {
  const [step, setStep] = useState(1);
  const [values, setValues] = useState(initialValues);
  const [status, setStatus] = useState("");
  const [rateMessage, setRateMessage] = useState("");

  useEffect(() => {
    const requestedRateId = new URLSearchParams(window.location.search).get("rate");
    if (!requestedRateId) return;

    const requestedRate = roomOptions.find((option) => option.id === requestedRateId);
    if (!requestedRate) {
      setRateMessage(
        "The accommodation option in this link was not recognized. Choose an option below.",
      );
      return;
    }

    setValues((current) => ({ ...current, rateOptionId: requestedRate.id }));
  }, []);

  function updateValue(field: keyof FormValues, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
    if (field === "rateOptionId") setRateMessage("");
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (step < 4) {
      setStep((current) => current + 1);
      setStatus("");
      return;
    }

    setStatus(
      "This is a demonstration confirmation. No enquiry was sent and no availability was checked.",
    );
  }

  function goBack() {
    setStep((current) => Math.max(1, current - 1));
    setStatus("");
  }

  const selectedRate = roomOptions.find(
    (option) => option.id === values.rateOptionId,
  );

  return (
    <section
      id="stay-enquiry"
      aria-labelledby="stay-enquiry-title"
      className="bg-cream px-5 py-20 sm:px-8 sm:py-28"
    >
      <div className="mx-auto grid max-w-[1320px] gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-gold">
            Stay enquiry
          </p>
          <h2
            id="stay-enquiry-title"
            className="mt-5 font-serif text-4xl leading-[1.05] text-ink sm:text-5xl"
          >
            Plan an enquiry for your stay.
          </h2>
          <p className="mt-6 text-base leading-7 text-stone">
            This four-step interface prepares a stay enquiry. It does not check live
            availability, send an enquiry or accept payments.
          </p>
          <p className="mt-4 text-sm leading-6 text-stone">
            A future booking backend or enquiry service will be required for live use.
          </p>

          <ol className="mt-8 grid gap-3 text-sm" aria-label="Enquiry progress">
            {[
              "Availability enquiry",
              "Room selection",
              "Guest details",
              "Enquiry confirmation",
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
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-gold">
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
                  required
                  value={values.guests}
                  onChange={(event) => updateValue("guests", event.target.value)}
                  className="mt-2 w-full rounded-[8px] border border-ink/20 px-4 py-3 text-base font-normal text-ink"
                />
              </label>
              {rateMessage ? (
                <p role="alert" className="mt-5 text-sm font-semibold text-ink">
                  {rateMessage}
                </p>
              ) : null}
              {selectedRate ? (
                <p className="mt-5 rounded-[10px] border border-gold/50 bg-cream p-4 text-sm leading-6 text-ink">
                  Selected option: {selectedRate.categoryTitle} · {selectedRate.label} · KSh{" "}
                  {selectedRate.amount} per night. It will be preselected in the next step.
                </p>
              ) : null}
            </div>
          ) : null}

          {step === 2 ? (
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-gold">
                Step 2 · Room selection
              </p>
              <h3 className="mt-3 font-serif text-3xl text-ink">
                Select accommodation and occupancy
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
                        KSh {option.amount} per night
                      </span>
                    </span>
                  </label>
                ))}
              </fieldset>
              <p className="mt-5 text-sm leading-6 text-stone">
                This is a preference only; it does not check live availability or confirm a booking.
              </p>
            </div>
          ) : null}

          {step === 3 ? (
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-gold">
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
                Message
                <textarea
                  name="message"
                  rows={4}
                  value={values.message}
                  onChange={(event) => updateValue("message", event.target.value)}
                  className="mt-2 w-full rounded-[8px] border border-ink/20 px-4 py-3 text-base font-normal text-ink"
                />
              </label>
            </div>
          ) : null}

          {step === 4 ? (
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-gold">
                Step 4 · Enquiry confirmation
              </p>
              <h3 className="mt-3 font-serif text-3xl text-ink">Review your enquiry preview</h3>
              <dl className="mt-6 grid gap-4 text-sm">
                <div className="border-b border-ink/10 pb-4">
                  <dt className="text-stone">Preferred dates</dt>
                  <dd className="mt-1 font-semibold text-ink">
                    {values.checkIn || "Not provided"} → {values.checkOut || "Not provided"}
                  </dd>
                </div>
                <div className="border-b border-ink/10 pb-4">
                  <dt className="text-stone">Guests</dt>
                  <dd className="mt-1 font-semibold text-ink">{values.guests}</dd>
                </div>
                <div className="border-b border-ink/10 pb-4">
                  <dt className="text-stone">Selected accommodation option</dt>
                  <dd className="mt-1 font-semibold text-ink">
                    {selectedRate
                      ? `${selectedRate.categoryTitle} · ${selectedRate.label} · KSh ${selectedRate.amount} per night`
                      : "No option selected"}
                  </dd>
                </div>
                <div>
                  <dt className="text-stone">Guest</dt>
                  <dd className="mt-1 font-semibold text-ink">
                    {values.name} · {values.email}
                  </dd>
                </div>
              </dl>
              <p className="mt-6 border-l-2 border-gold pl-4 text-sm leading-6 text-stone">
                This preview does not confirm availability or reservation status.
              </p>
            </div>
          ) : null}

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            {step > 1 ? (
              <button
                type="button"
                onClick={goBack}
                className="rounded-[10px] border-2 border-ink/20 px-7 py-4 text-xs font-bold uppercase tracking-[0.16em] text-ink"
              >
                Back
              </button>
            ) : null}
            <button
              type="submit"
              className="rounded-[10px] bg-ink px-7 py-4 text-xs font-bold uppercase tracking-[0.16em] text-white transition hover:bg-stone"
            >
              {step < 4 ? "Continue" : "Complete Preview"}
            </button>
          </div>

          <p aria-live="polite" className="mt-5 text-sm leading-6 text-stone">
            {status}
          </p>
        </form>
      </div>
    </section>
  );
}
