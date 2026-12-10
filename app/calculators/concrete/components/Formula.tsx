"use client";

import { useState } from "react";

type FormulaItem = {
  title: string;
  description: string;
  formula?: string;
  formulas?: string[];
};

const formulaItems: FormulaItem[] = [
  {
    title: "Concrete Volume & US Conversions",
    description:
      "Calculate wet concrete volume from length, width, and depth. US construction standards express volume in cubic feet or cubic yards, where cubic yards are calculated by dividing cubic feet by 27.",
    formulas: [
      "Volume (ft³) = Length × Width × Depth",
      "Volume (yd³) = Volume (ft³) ÷ 27",
      "1 yd³ = 27 ft³",
    ],
  },
  {
    title: "Premix Bag Yields (80-lb, 60-lb, 40-lb)",
    description:
      "For bagged concrete projects, material quantities are estimated using standard pre-blended bag yields per cubic foot of concrete needed.",
    formulas: [
      "80-lb bag ≈ 0.60 ft³ yield (approx. 45 bags per yd³)",
      "60-lb bag ≈ 0.45 ft³ yield (approx. 60 bags per yd³)",
      "40-lb bag ≈ 0.30 ft³ yield (approx. 90 bags per yd³)",
      "Bags Needed = Total Cubic Feet Needed ÷ Bag Yield",
    ],
  },
  {
    title: "Waste Allowance",
    description:
      "US best practices recommend adding a 5% to 10% waste allowance to account for uneven subgrade excavation, spillage, and formwork deflection.",
    formula: "Total Volume (with waste) = Calculated Volume × (1 + Waste %)",
  },
  {
    title: "Dimension & Unit Conversions",
    description:
      "Standard conversion factors between feet, inches, yards, meters, and centimeters.",
    formulas: [
      "1 ft = 0.3048 m = 12 in",
      "1 yd = 3 ft = 0.9144 m",
      "1 m³ = 35.3147 ft³ = 1.30795 yd³",
    ],
  },
  {
    title: "Water Requirement",
    description:
      "Mixing water is estimated based on water-cement ratios (typically 0.45 to 0.50) and workability requirements.",
    formulas: [
      "Water = Cement Weight × Water-Cement Ratio",
      "US Gallons = Liters ÷ 3.7854",
    ],
  },
  {
    title: "Material Cost",
    description:
      "Calculate total project cost using unit prices entered for premix bags or bulk materials.",
    formulas: [
      "Material Cost = Quantity × Unit Price",
      "Total Cost = Sum of All Material Costs",
    ],
  },
  {
    title: "Multiple Pieces / Slabs",
    description:
      "If calculating multiple identical slabs, footings, or walls, total requirements scale linearly.",
    formula: "Total Requirement = Requirement per Piece × Quantity",
  },
  {
    title: "Metric / Nominal Mix Mode (Optional)",
    description:
      "When using field-batched nominal mix mode rather than standard US premix bags, empirical dry volume factors, mix ratios, and bulk densities apply:",
    formulas: [
      "Dry Volume = Wet Volume × 1.54 (accounts for aggregate voids)",
      "Nominal Mix Example: 1 : 2 : 4 (Cement : Sand : Aggregate) → Total Ratio = 7",
      "Cement Bulk Density = 1440 kg/m³",
    ],
  },
];

export default function Formula() {
  const [open, setOpen] = useState(false);

  return (
    <section className="w-full overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
      <button
        type="button"
        onClick={() => setOpen((previous) => !previous)}
        className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-7"
        aria-expanded={open}
      >
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-600">
            How it works
          </p>

          <h2 className="mt-1 text-2xl font-black tracking-tight text-slate-950 sm:text-3xl">
            Formula
          </h2>

          <p className="mt-1 text-sm text-slate-500 sm:text-base">
            Understand the concrete volume, US premix bag yields, waste allowance, and cost calculations.
          </p>
        </div>

        <span
          aria-hidden="true"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-100 text-xl font-semibold text-slate-700"
        >
          {open ? "−" : "+"}
        </span>
      </button>

      {open && (
        <div className="border-t border-slate-100 px-5 py-5 sm:px-7 sm:py-7">
          <div className="rounded-2xl bg-blue-50 px-5 py-4">
            <p className="text-sm leading-6 text-blue-800 sm:text-base">
              Calculations adhere to US construction standards: volume in cubic feet and cubic yards (cubic feet ÷ 27), standard 80-lb, 60-lb, and 40-lb premix bag yields, recommended 5–10% waste allowances, and material cost estimations. Metric and nominal mix calculations (1:2:4, 1.54 dry volume factor, 1440 kg/m³) are available in optional Metric / Nominal Mix Mode.
            </p>
          </div>

          <div className="mt-5 space-y-3">
            {formulaItems.map((item, index) => (
              <FormulaBox
                key={item.title}
                number={index + 1}
                title={item.title}
                description={item.description}
                formula={item.formula}
                formulas={item.formulas}
              />
            ))}
          </div>

          <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-5">
            <h3 className="text-base font-bold text-amber-900 sm:text-lg">
              Important Note
            </h3>

            <p className="mt-2 text-sm leading-6 text-amber-800 sm:text-base">
              These results are estimates for material planning, not a
              structural mix design. Actual quantities can vary with
              moisture content, aggregate grading, material density,
              compaction, placement losses and the specified concrete
              strength. For structural work, follow the project
              specifications and applicable engineering standards.
            </p>
          </div>
        </div>
      )}
    </section>
  );
}

type FormulaBoxProps = {
  number: number;
  title: string;
  description: string;
  formula?: string;
  formulas?: string[];
};

function FormulaBox({
  number,
  title,
  description,
  formula,
  formulas,
}: FormulaBoxProps) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:p-5">
      <div className="flex gap-3">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-100 text-xs font-bold text-blue-700">
          {number}
        </div>

        <div className="min-w-0 flex-1">
          <h3 className="text-base font-bold text-slate-900 sm:text-lg">
            {title}
          </h3>

          <p className="mt-1 text-sm leading-6 text-slate-500 sm:text-base">
            {description}
          </p>

          {formula && (
            <div className="mt-3 overflow-hidden rounded-xl border border-slate-200 bg-white px-4 py-3">
              <code className="block whitespace-normal break-words text-sm font-semibold leading-6 text-blue-700 sm:text-base">
                {formula}
              </code>
            </div>
          )}

          {formulas && formulas.length > 0 && (
            <div className="mt-3 space-y-2">
              {formulas.map((item) => (
                <div
                  key={item}
                  className="overflow-hidden rounded-xl border border-slate-200 bg-white px-4 py-3"
                >
                  <code className="block whitespace-normal break-words text-sm font-medium leading-6 text-blue-700 sm:text-base">
                    {item}
                  </code>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
