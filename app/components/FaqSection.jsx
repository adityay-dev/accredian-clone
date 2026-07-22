"use client";

import { useState } from "react";

const faqs = [
  {
    question: "Who should enroll in these programs?",
    answer:
      "These programs are ideal for professionals, team leads, and aspiring managers who want practical growth.",
  },
  {
    question: "Do I need prior experience?",
    answer:
      "Many courses are beginner-friendly, while others are best suited for professionals with some domain experience.",
  },
  {
    question: "Are live sessions included?",
    answer:
      "Yes. Learners get access to live mentoring, guided projects, and recordings for flexible review.",
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="px-6 py-20 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl rounded-4xl bg-slate-900 px-8 py-12 text-white sm:px-10 lg:px-16">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-sky-400">
            FAQ
          </p>
          <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">
            Questions learners ask before they begin
          </h2>
        </div>

        <div className="mt-10 space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={faq.question}
                className="rounded-2xl border border-white/10 bg-white/10 p-4"
              >
                <button
                  className="flex w-full items-center justify-between text-left"
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                >
                  <span className="text-lg font-medium">{faq.question}</span>
                  <span className="text-2xl text-sky-300">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>
                {isOpen && (
                  <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-300">
                    {faq.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
