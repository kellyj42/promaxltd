"use client";

const steps = [
  {
    title: "Tell us what needs attention",
    desc: "Share your space, service type, and preferred timing through WhatsApp or the request form.",
  },
  {
    title: "Get a tailored response fast",
    desc: "We review the request quickly and guide you to the right cleaning or fumigation solution.",
  },
  {
    title: "Enjoy a healthier, polished space",
    desc: "Our team arrives prepared to deliver a cleaner result with a professional finish.",
  },
];

export default function Process() {
  return (
    <section className="relative py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-12 max-w-2xl">
          <p className="eyebrow">How it works</p>
          <h2 className="mt-5 text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
            A booking flow that feels straightforward, fast, and high-touch.
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {steps.map((step, index) => (
            <div
              key={step.title}
              className="soft-card relative rounded-[1.75rem] p-7"
            >
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-900 text-sm font-semibold text-white">
                0{index + 1}
              </div>
              <h3 className="text-xl font-semibold text-slate-900">
                {step.title}
              </h3>
              <p className="mt-3 leading-7 text-slate-600">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
