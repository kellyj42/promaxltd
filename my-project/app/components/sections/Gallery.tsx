"use client";

import Image from "next/image";

const galleryItems = [
  {
    src: "/ourservices/upholstery-before-red-sofa.jpeg",
    title: "Before upholstery cleaning",
    tag: "Before",
  },
  {
    src: "/ourservices/leather-sofa-after-cleaning.jpeg",
    title: "Leather sofa refresh",
    tag: "After",
  },
  {
    src: "/ourservices/office-chair-before-cleaning.jpeg",
    title: "Office chair stain build-up",
    tag: "Before",
  },
  {
    src: "/ourservices/wooden-chair-after-cleaning.jpeg",
    title: "Fabric chair after cleaning",
    tag: "After",
  },
  {
    src: "/ourservices/rug-after-cleaning.jpeg",
    title: "Rug cleaning result",
    tag: "After",
  },
  {
    src: "/ourservices/grey-sofa-after-cleaning.jpeg",
    title: "Grey lounge set finish",
    tag: "After",
  },
  {
    src: "/ourservices/sofa-set-after-cleaning.jpeg",
    title: "Full sofa set cleaned",
    tag: "After",
  },
  {
    src: "/ourservices/rooftop-cleaning-finish.jpeg",
    title: "Exterior surface cleaning",
    tag: "After",
  },
];

export default function Gallery() {
  return (
    <section className="section-shell relative overflow-hidden py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-12 max-w-3xl">
          <p className="eyebrow">Recent work</p>
          <h2 className="mt-5 text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
            Real project photos that make the website feel more authentic.
          </h2>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">
            These images work best as proof content, not decoration. They show
            actual upholstery, rug, chair, and surface-cleaning results, which
            gives the site credibility immediately.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="soft-card rounded-[2rem] p-5">
            <div className="grid gap-4 sm:grid-cols-2">
              {galleryItems.map((item) => (
                <div
                  key={item.src}
                  className="overflow-hidden rounded-[1.5rem] border border-slate-200 bg-white"
                >
                  <div className="relative aspect-[4/5]">
                    <Image
                      src={item.src}
                      alt={item.title}
                      fill
                      sizes="(min-width: 640px) 50vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex items-center justify-between gap-3 px-4 py-4">
                    <p className="text-sm font-semibold text-slate-900">
                      {item.title}
                    </p>
                    <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-slate-600">
                      {item.tag}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-[2rem] bg-slate-950 p-6 text-white shadow-[0_30px_80px_rgba(15,23,42,0.2)]">
              <p className="eyebrow border-white/10 bg-white/10 text-emerald-300 shadow-none">
                Video proof
              </p>
              <h3 className="mt-5 text-2xl font-semibold">
                Use the service video as a trust block, not a hero background.
              </h3>
              <p className="mt-4 text-sm leading-7 text-slate-300">
                The video belongs here because it supports credibility after the
                visitor already understands the offer. It helps the site feel
                more real without competing with the headline.
              </p>

              <div className="mt-6 overflow-hidden rounded-[1.5rem] border border-white/10">
                <video
                  className="h-auto w-full"
                  controls
                  muted
                  playsInline
                  preload="metadata"
                >
                  <source
                    src="/ourservices/cleaning-work-showcase.mp4"
                    type="video/mp4"
                  />
                </video>
              </div>
            </div>

            <div className="soft-card rounded-[2rem] p-6">
              <h3 className="text-xl font-semibold text-slate-900">
                Best content placement
              </h3>
              <div className="mt-5 space-y-4 text-sm leading-7 text-slate-600">
                <p>
                  Keep polished branding visuals in the hero, then use these
                  real photos in the middle of the page where people start
                  asking, “Can they actually do the work?”
                </p>
                <p>
                  The furniture and rug shots are strongest for a gallery or
                  recent-work section. The rooftop image broadens the perceived
                  service range, so it earns a slot too.
                </p>
                <p>
                  Avoid stuffing all 46 images into the homepage. A curated set
                  of 6-8 strong images looks more premium than showing
                  everything.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
