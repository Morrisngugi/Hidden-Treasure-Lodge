"use client";

import { FormEvent, useState } from "react";

export function StayEnquiryForm() {
  const [status, setStatus] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus(
      "This demonstration form did not send your enquiry. Owner confirmation and backend integration are required.",
    );
  }

  return (
    <section
      id="stay-enquiry"
      aria-labelledby="stay-enquiry-title"
      className="scroll-mt-24 bg-cream px-5 py-20 sm:px-8 sm:py-28"
    >
      <div className="mx-auto grid max-w-[1320px] gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-gold">
            Enquiry form
          </p>
          <h2
            id="stay-enquiry-title"
            className="mt-5 font-serif text-4xl leading-[1.05] text-ink sm:text-5xl"
          >
            Enquire about a stay.
          </h2>
          <p className="mt-6 text-base leading-7 text-stone">
            This is a clearly labeled demonstration form. It does not send enquiries,
            check availability or accept payments.
          </p>
          <p className="mt-4 text-sm leading-6 text-stone">
            Contact details, booking provider and enquiry handling require owner approval.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-[16px] border border-ink/10 bg-white p-6 shadow-quiet sm:p-8"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="text-sm font-semibold text-ink">
              Name
              <input
                name="name"
                type="text"
                required
                autoComplete="name"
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
                className="mt-2 w-full rounded-[8px] border border-ink/20 px-4 py-3 text-base font-normal text-ink"
              />
            </label>
            <label className="text-sm font-semibold text-ink">
              Preferred check-in
              <input
                name="check-in"
                type="date"
                className="mt-2 w-full rounded-[8px] border border-ink/20 px-4 py-3 text-base font-normal text-ink"
              />
            </label>
            <label className="text-sm font-semibold text-ink">
              Preferred check-out
              <input
                name="check-out"
                type="date"
                className="mt-2 w-full rounded-[8px] border border-ink/20 px-4 py-3 text-base font-normal text-ink"
              />
            </label>
            <label className="text-sm font-semibold text-ink">
              Guests
              <input
                name="guests"
                type="number"
                min="1"
                defaultValue="2"
                className="mt-2 w-full rounded-[8px] border border-ink/20 px-4 py-3 text-base font-normal text-ink"
              />
            </label>
            <label className="text-sm font-semibold text-ink">
              Phone <span className="font-normal text-stone">(optional)</span>
              <input
                name="phone"
                type="tel"
                autoComplete="tel"
                className="mt-2 w-full rounded-[8px] border border-ink/20 px-4 py-3 text-base font-normal text-ink"
              />
            </label>
          </div>

          <label className="mt-5 block text-sm font-semibold text-ink">
            Message
            <textarea
              name="message"
              rows={4}
              className="mt-2 w-full rounded-[8px] border border-ink/20 px-4 py-3 text-base font-normal text-ink"
            />
          </label>

          <button
            type="submit"
            className="mt-6 rounded-[10px] bg-ink px-7 py-4 text-xs font-bold uppercase tracking-[0.16em] text-white transition hover:bg-stone"
          >
            Prepare enquiry
          </button>

          <p aria-live="polite" className="mt-5 text-sm leading-6 text-stone">
            {status}
          </p>
        </form>
      </div>
    </section>
  );
}
