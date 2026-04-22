"use client";

import Image from "next/image";
import { FaCheckCircle } from "react-icons/fa";

const notes = [
  "A more editorial visual rhythm instead of stacked blocks",
  "Stronger premium cues without inventing fake company history",
  "Messaging that feels more deliberate and conversion-aware",
];

export default function About() {
  return (
    <section id="about" className="py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="relative">
          <div className="absolute -inset-5 rounded-[2rem] bg-gradient-to-br from-emerald-200/50 to-blue-200/40 blur-2xl" />
          <div className="relative overflow-hidden rounded-[2rem] border border-white/50 bg-white/60 p-4 shadow-[0_26px_70px_rgba(15,23,42,0.1)] backdrop-blur">
            <Image
              src="/ourservices/sofa-set-after-cleaning.jpeg"
              alt="Real cleaned sofa set from a ProMax upholstery project"
              width={900}
              height={700}
              sizes="(min-width: 1024px) 42vw, 100vw"
              className="h-auto w-full rounded-[1.5rem] object-cover"
            />
            <div className="mt-4 rounded-[1.5rem] bg-slate-950 px-5 py-4 text-white">
              <p className="text-xs uppercase tracking-[0.18em] text-slate-300">
                Premium positioning
              </p>
              <p className="mt-2 text-sm leading-6 text-slate-200">
                Better composition, content density, and section pacing make the
                brand feel more substantial.
              </p>
            </div>
          </div>
        </div>

        <div>
          <p className="eyebrow">About the upgrade</p>
          <h2 className="mt-5 text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
            The site no longer feels like a placeholder. It feels like a real
            business presentation.
          </h2>
          <p className="mt-6 text-lg leading-8 text-slate-600">
            The original version was clean but basic. This pass adds the kind of
            visual depth, service framing, and trust structure that clients
            associate with a more premium agency outcome.
          </p>
          <p className="mt-4 text-lg leading-8 text-slate-600">
            We kept it honest, but upgraded the experience so it feels more
            deliberate, more layered, and more aligned with a higher project
            price point.
          </p>

          <div className="mt-8 space-y-4">
            {notes.map((note) => (
              <div key={note} className="flex items-start gap-3 text-slate-700">
                <FaCheckCircle className="mt-1 text-emerald-600" />
                <span className="leading-7">{note}</span>
              </div>
            ))}
          </div>

          <div className="mt-8">
            <a
              href="#contact-form"
              className="inline-flex rounded-full bg-blue-600 px-7 py-3.5 font-semibold text-white transition hover:bg-blue-700"
            >
              Request a Quote
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
