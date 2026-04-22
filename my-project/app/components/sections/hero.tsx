"use client";

import { FaArrowRight, FaBolt, FaCheckCircle, FaPhone, FaShieldAlt } from "react-icons/fa";
import Image from "next/image";

const highlights = [
  "Detail-focused home and office cleaning",
  "Fast-response fumigation support",
  "Professional presentation from first contact",
];

export default function Hero() {
  return (
    <section
      id="main-content"
      className="section-shell relative overflow-hidden pb-20 pt-32"
    >
      <div className="absolute left-[-5%] top-20 h-72 w-72 rounded-full bg-emerald-200/60 blur-3xl" />
      <div className="absolute right-[-6%] top-12 h-80 w-80 rounded-full bg-sky-200/70 blur-3xl" />

      <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 lg:grid-cols-[1.02fr_0.98fr]">
        <div className="relative z-10">
          <p className="eyebrow">Premium cleaning experience</p>
          <h1 className="mt-6 max-w-3xl text-5xl font-bold leading-[1.02] tracking-tight text-slate-950 md:text-6xl">
            A sharper, more trustworthy first impression for a service people
            need to feel confident booking.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
            ProMax now feels more established online through stronger hierarchy,
            clearer messaging, higher-end section design, and a booking flow
            that feels more deliberate than a basic brochure page.
          </p>

          <div className="mt-8 grid max-w-2xl gap-3 sm:grid-cols-2">
            <div className="glass-panel rounded-2xl p-4">
              <div className="flex items-center gap-3 text-slate-900">
                <FaBolt className="text-blue-600" />
                <span className="font-semibold">Urgent requests welcome</span>
              </div>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Same-day positioning is surfaced earlier so visitors immediately
                understand responsiveness.
              </p>
            </div>
            <div className="glass-panel rounded-2xl p-4">
              <div className="flex items-center gap-3 text-slate-900">
                <FaShieldAlt className="text-emerald-600" />
                <span className="font-semibold">Professional trust signals</span>
              </div>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Better copy, proof sections, and cleaner layout improve
                perceived value quickly.
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#contact-form"
              className="inline-flex items-center gap-3 rounded-full bg-slate-950 px-7 py-3.5 font-semibold text-white transition hover:bg-slate-800"
            >
              Get a Premium Quote
              <FaArrowRight className="text-sm" />
            </a>
            <a
              href="tel:+256763835018"
              className="inline-flex items-center gap-3 rounded-full border border-slate-300 bg-white px-7 py-3.5 font-semibold text-slate-800 transition hover:border-blue-500 hover:text-blue-600"
            >
              <FaPhone />
              Call Now
            </a>
          </div>

          <div className="mt-8 space-y-3">
            {highlights.map((item) => (
              <div key={item} className="flex items-center gap-3 text-slate-700">
                <FaCheckCircle className="text-emerald-600" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-slate-950 via-emerald-900 to-blue-900 opacity-10 blur-2xl" />
          <div className="relative overflow-hidden rounded-[2rem] border border-white/50 bg-white/60 p-4 shadow-[0_30px_80px_rgba(15,23,42,0.12)] backdrop-blur">
            <Image
              src="/ourservices/img.png"
              width={900}
              height={700}
              alt="Promotional cleaning banner showing a real upholstery cleaning project"
              priority
              sizes="(min-width: 1024px) 46vw, 100vw"
              className="h-auto w-full rounded-[1.5rem] object-cover"
            />

            <div className="mt-4 grid gap-3 md:grid-cols-3">
              <div className="rounded-2xl bg-slate-950 px-4 py-4 text-white">
                <p className="text-xs uppercase tracking-[0.18em] text-slate-300">
                  Real project
                </p>
                <p className="mt-2 text-sm leading-6">
                  This banner combines a real result with a stronger
                  first-impression visual for the homepage.
                </p>
              </div>
              <div className="rounded-2xl bg-emerald-50 px-4 py-4 text-slate-900">
                <p className="text-xs uppercase tracking-[0.18em] text-emerald-700">
                  Conversion
                </p>
                <p className="mt-2 text-sm leading-6">
                  Better CTAs and quote flow reduce hesitation.
                </p>
              </div>
              <div className="rounded-2xl bg-blue-50 px-4 py-4 text-slate-900">
                <p className="text-xs uppercase tracking-[0.18em] text-blue-700">
                  Confidence
                </p>
                <p className="mt-2 text-sm leading-6">
                  Trust sections make the business feel deeper and more real.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
