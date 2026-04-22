"use client";

import type { ReactNode } from "react";
import {
  FaBroom,
  FaBug,
  FaBuilding,
  FaChevronRight,
  FaCouch,
  FaHome,
  FaSpider,
  FaWindowMaximize,
} from "react-icons/fa";

const cleaningServices = [
  {
    icon: <FaHome />,
    title: "Home Cleaning",
    desc: "Routine and deep-cleaning support designed to make living spaces feel fresh, presentable, and healthy.",
  },
  {
    icon: <FaBuilding />,
    title: "Office Cleaning",
    desc: "A more polished environment for teams, visitors, and day-to-day operations across workspaces.",
  },
  {
    icon: <FaBroom />,
    title: "Post-Construction",
    desc: "Dust, debris, and finishing cleanup that turns a completed project into a usable space.",
  },
  {
    icon: <FaCouch />,
    title: "Sofa & Carpet Care",
    desc: "Focused cleaning for high-contact soft surfaces that easily collect dirt, stains, and odors.",
  },
  {
    icon: <FaWindowMaximize />,
    title: "Window Cleaning",
    desc: "Clearer glass and a brighter finish that lifts the appearance of homes and business premises.",
  },
];

const fumigationServices = [
  {
    icon: <FaBug />,
    title: "Bedbugs",
    desc: "Targeted treatment planning for persistent infestations that affect comfort and sleep quality.",
  },
  {
    icon: <FaBug />,
    title: "Cockroaches",
    desc: "Fast-response support for difficult infestations in homes, rentals, and business spaces.",
  },
  {
    icon: <FaSpider />,
    title: "Termites",
    desc: "Protective intervention for structures and interiors where long-term damage is a concern.",
  },
  {
    icon: <FaBug />,
    title: "Mosquitoes",
    desc: "Help reduce nuisance and improve comfort in interior and exterior living environments.",
  },
  {
    icon: <FaBug />,
    title: "Rodents",
    desc: "Safer removal and response planning for spaces affected by rats and similar pests.",
  },
];

function ServiceBlock({
  title,
  subtitle,
  items,
}: {
  title: string;
  subtitle: string;
  items: { icon: ReactNode; title: string; desc: string }[];
}) {
  return (
    <div className="soft-card rounded-[2rem] p-7 lg:p-8">
      <div className="mb-8 flex items-end justify-between gap-6">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">
            {subtitle}
          </p>
          <h3 className="mt-2 text-2xl font-semibold text-slate-900">{title}</h3>
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {items.map((service) => (
          <div
            key={service.title}
            className="group rounded-[1.5rem] border border-slate-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-xl"
          >
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-900 text-lg text-white transition group-hover:bg-emerald-600">
              {service.icon}
            </div>
            <h4 className="text-lg font-semibold text-slate-900">
              {service.title}
            </h4>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              {service.desc}
            </p>
            <div className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-emerald-700">
              Request this service
              <FaChevronRight className="text-xs" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Services() {
  return (
    <section id="services" className="py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-12 max-w-3xl">
          <p className="eyebrow">Services</p>
          <h2 className="mt-5 text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
            A service catalog that feels more intentional, specific, and worth
            paying attention to.
          </h2>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">
            Instead of generic tiles, the service area now reads like a business
            with range and structure. That helps justify a higher-value website
            presentation without adding fake complexity.
          </p>
        </div>

        <div className="space-y-8">
          <ServiceBlock
            title="Cleaning Services"
            subtitle="Residential and commercial"
            items={cleaningServices}
          />
          <ServiceBlock
            title="Fumigation Services"
            subtitle="Targeted pest response"
            items={fumigationServices}
          />
        </div>
      </div>
    </section>
  );
}
