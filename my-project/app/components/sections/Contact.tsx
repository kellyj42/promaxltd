"use client";

import { FormEvent, useState } from "react";
import {
  FaEnvelope,
  FaMapMarkerAlt,
  FaPhone,
  FaWhatsapp,
} from "react-icons/fa";

export default function Contact() {
  const [statusMessage, setStatusMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);
    const name = String(formData.get("name") || "").trim();
    const phone = String(formData.get("phone") || "").trim();
    const service = String(formData.get("service") || "").trim();
    const message = String(formData.get("message") || "").trim();

    const whatsappMessage = [
      "Hello ProMax, I would like to request a service.",
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Service: ${service}`,
      `Message: ${message}`,
    ].join("\n");

    const whatsappUrl = `https://wa.me/256763835018?text=${encodeURIComponent(
      whatsappMessage
    )}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    setStatusMessage(
      "Your request is ready in WhatsApp. Send the pre-filled message to complete your booking."
    );
    form.reset();
  }

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-slate-950 py-20 text-white"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(52,211,153,0.18),transparent_26%),radial-gradient(circle_at_80%_20%,rgba(59,130,246,0.18),transparent_24%)]" />
      <div className="relative mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8">
          <p className="eyebrow border-white/10 bg-white/10 text-emerald-300 shadow-none">
            Ready to book
          </p>
          <h2 className="mt-5 text-3xl font-bold tracking-tight md:text-4xl">
            End with a stronger conversion moment, not a weak contact block.
          </h2>

          <p className="mt-5 text-lg leading-8 text-slate-300">
            This darker, more premium close gives the homepage a better finish
            and makes the call to action feel more deliberate.
          </p>

          <div className="mt-8 space-y-5 text-slate-200">
            <div className="flex items-center gap-4">
              <FaPhone className="text-xl text-emerald-300" />
              <a href="tel:+256763835018" className="hover:text-white">
                0763 835 018
              </a>
            </div>
            <div className="flex items-center gap-4">
              <FaEnvelope className="text-xl text-sky-300" />
              <a
                href="mailto:promaxcleaningug@gmail.com"
                className="hover:text-white"
              >
                promaxcleaningug@gmail.com
              </a>
            </div>
            <div className="flex items-center gap-4">
              <FaMapMarkerAlt className="text-xl text-emerald-300" />
              <span>Kampala, Uganda</span>
            </div>
          </div>

          <a
            href="https://wa.me/256763835018"
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-flex items-center gap-3 rounded-full bg-emerald-500 px-7 py-3.5 font-semibold text-slate-950 transition hover:bg-emerald-400"
          >
            <FaWhatsapp />
            Chat on WhatsApp
          </a>
        </div>

        <div
          id="contact-form"
          className="rounded-[2rem] border border-white/10 bg-white p-8 text-slate-900 shadow-[0_26px_80px_rgba(0,0,0,0.2)]"
        >
          <h3 className="text-2xl font-semibold">Request a Service</h3>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600">
            Fill in your details and we will open a pre-filled WhatsApp request
            so the handoff feels immediate and personal.
          </p>

          <form className="mt-8 grid gap-4 md:grid-cols-2" onSubmit={handleSubmit}>
            <div>
              <label
                htmlFor="name"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Your Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                autoComplete="name"
                placeholder="Jane Doe"
                className="w-full rounded-2xl border border-slate-300 px-4 py-3 focus:border-emerald-600 focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="phone"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Phone Number
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                required
                autoComplete="tel"
                placeholder="07XX XXX XXX"
                className="w-full rounded-2xl border border-slate-300 px-4 py-3 focus:border-emerald-600 focus:outline-none"
              />
            </div>

            <div className="md:col-span-2">
              <label
                htmlFor="service"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Service Needed
              </label>
              <select
                id="service"
                name="service"
                required
                defaultValue=""
                className="w-full rounded-2xl border border-slate-300 px-4 py-3 focus:border-emerald-600 focus:outline-none"
              >
                <option value="" disabled>
                  Select Service
                </option>
                <option>Home Cleaning</option>
                <option>Office Cleaning</option>
                <option>Fumigation</option>
                <option>Sofa & Carpet Cleaning</option>
                <option>Post-Construction Cleaning</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <label
                htmlFor="message"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Your Message
              </label>
              <textarea
                id="message"
                name="message"
                placeholder="Tell us about your space, location, preferred time, or specific issue."
                rows={5}
                required
                className="w-full rounded-2xl border border-slate-300 px-4 py-3 focus:border-emerald-600 focus:outline-none"
              ></textarea>
            </div>

            <div className="md:col-span-2 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="submit"
                className="inline-flex items-center justify-center rounded-full bg-slate-950 px-7 py-3.5 font-semibold text-white transition hover:bg-slate-800"
              >
                Send Request
              </button>
              <p aria-live="polite" className="max-w-md text-sm leading-6 text-slate-600">
                {statusMessage}
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
