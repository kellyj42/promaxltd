"use client";

const faqs = [
  {
    q: "How quickly can I get a response?",
    a: "Urgent requests can be handled quickly, and the site now makes that visible right from the hero and contact flow.",
  },
  {
    q: "Do you handle both residential and commercial spaces?",
    a: "Yes. The homepage now speaks clearly to homes, offices, and broader commercial environments so visitors know the company can serve different needs.",
  },
  {
    q: "How do I request a quote?",
    a: "Visitors can use the improved contact form, which opens a pre-filled WhatsApp request for a faster handoff and fewer drop-offs.",
  },
  {
    q: "Can I ask about a specific pest or cleaning problem?",
    a: "Yes. The service and contact sections are designed to help people mention their exact issue, timing, and location before they send the request.",
  },
];

export default function FAQ() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-5xl px-6">
        <div className="mb-10 text-center">
          <p className="eyebrow">FAQ</p>
          <h2 className="mt-5 text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
            Questions people usually ask before booking.
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((item) => (
            <details
              key={item.q}
              className="soft-card rounded-[1.5rem] p-6 open:bg-white"
            >
              <summary className="cursor-pointer list-none text-lg font-semibold text-slate-900">
                {item.q}
              </summary>
              <p className="mt-4 max-w-3xl leading-7 text-slate-600">
                {item.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
