
"use client";

import { useState } from "react";

const faqs = [
  {
    question: "How is concrete volume calculated?",
    answer:
      "Concrete volume is calculated by multiplying length × width × depth. Results are displayed in cubic yards (yd³), cubic feet (ft³), and cubic meters (m³), using standard US measurement units.",
  },
  {
    question: "How much concrete do I need for my project?",
    answer:
      "Enter length, width, and thickness/depth, along with a recommended 5–10% waste allowance. The calculator estimates your total volume in ready-mix cubic yards as well as the number of premixed bags needed.",
  },
  {
    question: "How many cubic feet are in a cubic yard of concrete?",
    answer:
      "One cubic yard equals 27 cubic feet (27 ft³). To convert cubic feet to cubic yards, divide the cubic-foot quantity by 27, which is the standard basis for ordering ready-mix concrete.",
  },
  {
    question: "How many 80-lb, 60-lb, or 40-lb concrete bags do I need?",
    answer:
      "The calculator estimates standard pre-mixed concrete bag quantities (such as 80-lb, 60-lb, or 40-lb bags) based on your project volume and waste allowance. (Note: 94-lb cement bags, 1440 kg/m³ cement density, and 1:2:4 mix proportions are available under optional Metric / Nominal Mix Mode only).",
  },
  {
    question: "How are raw materials (cement, sand, and aggregate) estimated?",
    answer:
      "For standard US ready-mix or bagged concrete, raw material breakdowns are not required. When using the optional Metric / Nominal Mix Mode, sand and aggregate quantities are estimated using dry volume calculations and proportions like 1:2:4, incorporating a standard 1.54 dry volume factor and 1440 kg/m³ cement density.",
  },
  {
    question: "Can I enter measurements in feet and inches?",
    answer:
      "Yes. The calculator fully supports US standard units (feet and inches), fractional measurements, as well as metric units (meters, centimeters, and millimeters).",
  },
  {
    question: "Can I estimate concrete material costs?",
    answer:
      "Yes. Enter prices per cubic yard, cubic foot, or per bag (80-lb, 60-lb, 40-lb, or 94-lb) to estimate your total project material costs across materials for which you enter a price.",
  },
  {
    question: "What is dry volume in concrete estimation?",
    answer:
      "Dry volume estimates the combined volume of ingredients before mixing. Under the optional Metric / Nominal Mix Mode, this calculator uses a standard factor of 1.54 multiplied by wet concrete volume as an estimating assumption.",
  },
  {
    question: "Which concrete mix ratios can I use?",
    answer:
      "Standard US projects typically use ready-mix concrete or pre-blended bag strengths (e.g., 3000 PSI, 4000 PSI). Preset mix ratios (such as 1:2:4) and custom mix options are available in the optional Metric / Nominal Mix Mode.",
  },
  {
    question: "How is the water requirement estimated?",
    answer:
      "When calculating raw mix proportions in the optional Metric / Nominal Mix Mode, water can be estimated using a water-cement ratio of 0.50. For ready-mix or bagged concrete, always follow manufacturer instructions or project mix specifications.",
  },
  {
    question: "Does the calculator include a waste allowance?",
    answer:
      "Yes. US construction best practices recommend adding a 5–10% waste allowance to your calculated volume when ordering ready-mix concrete or bags to account for uneven subgrades, formwork deflection, and spillage.",
  },
  {
    question: "Is the CornerSpan concrete calculator free?",
    answer:
      "Yes. The online concrete calculator is free to use on any phone, tablet, or computer without creating an account.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section
      className="w-full overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm"
      aria-labelledby="concrete-calculator-faq"
    >
      <div className="border-b border-slate-100 px-5 py-5 sm:px-7">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-600">
          FAQ
        </p>

        <h2
          id="concrete-calculator-faq"
          className="mt-1 text-2xl font-black tracking-tight text-slate-950 sm:text-3xl"
        >
          Frequently Asked Questions
        </h2>

        <p className="mt-1 max-w-2xl text-sm leading-6 text-slate-500 sm:text-base">
          Answers about concrete volume, cement bags, mix ratios,
          material quantities and cost estimates.
        </p>
      </div>

      <div>
        {faqs.map((faq, index) => {
          const isOpen = openIndex === index;

          return (
            <div
              key={faq.question}
              className="border-b border-slate-100 last:border-b-0"
            >
              <button
                type="button"
                onClick={() =>
                  setOpenIndex(isOpen ? null : index)
                }
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition hover:bg-slate-50 sm:px-7 sm:py-5"
              >
                <span className="text-sm font-bold leading-6 text-slate-900 sm:text-base">
                  {faq.question}
                </span>

                <span
                  aria-hidden="true"
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-lg font-semibold transition ${
                    isOpen
                      ? "bg-blue-600 text-white"
                      : "bg-slate-100 text-slate-700"
                  }`}
                >
                  {isOpen ? "−" : "+"}
                </span>
              </button>

              {isOpen && (
                <div className="px-5 pb-5 sm:px-7">
                  <div className="rounded-2xl bg-slate-50 px-4 py-4 sm:px-5">
                    <p className="text-sm leading-6 text-slate-600 sm:text-base">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
