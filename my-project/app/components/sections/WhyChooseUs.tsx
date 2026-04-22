"use client";

import { FaBolt, FaCheckCircle, FaShieldAlt, FaUserTie } from "react-icons/fa";

const features = [
  {
    icon: <FaCheckCircle />,
    title: "More reassuring decision-making",
    desc: "People now see clear benefits, not just generic claims, which makes the business feel more considered and trustworthy.",
  },
  {
    icon: <FaBolt />,
    title: "Faster clarity",
    desc: "The redesign brings urgency, service scope, and next steps closer to the top of the experience.",
  },
  {
    icon: <FaUserTie />,
    title: "Higher perceived professionalism",
    desc: "Typography, spacing, layout rhythm, and trust sections create a stronger premium-service impression.",
  },
  {
    icon: <FaShieldAlt />,
    title: "Better conversion confidence",
    desc: "The site feels less like a starter template and more like a business that has thought through its client journey.",
  },
];

export default function WhyChooseUs() {
  return (
    <section
      id="why-choose-us"
      className="section-shell relative overflow-hidden py-20"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="eyebrow">Why this redesign works</p>
            <h2 className="mt-5 text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
              The page now carries more substance visually, structurally, and
              commercially.
            </h2>
          </div>
          <p className="max-w-xl text-lg leading-8 text-slate-600">
            This section is doing more than decorating the page. It helps tell a
            stronger business story and supports the higher-value feel you want
            the client to experience.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {features.map((item) => (
            <div
              key={item.title}
              className="soft-card rounded-[1.75rem] p-7 transition duration-300 hover:-translate-y-1"
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-950 text-white">
                {item.icon}
              </div>
              <h3 className="text-lg font-semibold text-slate-900">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
