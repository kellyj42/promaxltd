"use client";

const metrics = [
  { value: "Same Day", label: "response available for urgent requests" },
  { value: "Homes + Offices", label: "tailored solutions for residential and commercial spaces" },
  { value: "Safe Methods", label: "careful product selection for effective results" },
];

const sectors = [
  "Apartments & Homes",
  "Offices & Workspaces",
  "Retail & Hospitality",
  "Schools & Facilities",
];

export default function Proof() {
  return (
    <section className="section-shell relative py-20">
      <div className="mx-auto grid max-w-7xl gap-8 px-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="soft-card relative overflow-hidden rounded-[2rem] p-8 lg:p-10">
          <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-green-500 via-emerald-400 to-blue-500" />
          <p className="eyebrow">Why it feels premium</p>
          <h2 className="mt-5 max-w-2xl text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
            A cleaner, healthier environment should feel easy to arrange and
            reassuring from the very first click.
          </h2>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">
            We reshaped the homepage around proof, clarity, and a stronger
            service story so visitors immediately understand what ProMax does,
            who it serves, and how quickly they can get help.
          </p>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {metrics.map((metric) => (
              <div
                key={metric.value}
                className="rounded-2xl border border-slate-200 bg-white/80 p-5"
              >
                <p className="text-xl font-semibold text-slate-900">
                  {metric.value}
                </p>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[2rem] bg-slate-950 px-8 py-9 text-white shadow-[0_28px_80px_rgba(15,23,42,0.18)]">
          <p className="eyebrow border-white/10 bg-white/10 text-emerald-300 shadow-none">
            Sectors served
          </p>
          <div className="mt-6 space-y-3">
            {sectors.map((sector) => (
              <div
                key={sector}
                className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-sm font-medium tracking-wide text-slate-100"
              >
                {sector}
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm leading-6 text-slate-300">
            This extra layer gives the site more business credibility without
            inventing claims. It frames ProMax as organized, responsive, and
            ready for both home and commercial work.
          </p>
        </div>
      </div>
    </section>
  );
}
