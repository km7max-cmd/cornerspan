import { calculateConcrete } from "../utils/calculateConcrete";

// Worked example for a 10x12 ft slab at 4 inches thick using US construction standards.
const example = calculateConcrete(10, 12, 4, "Feet", "Feet", "Inch", { cement: 1, sand: 2, aggregate: 4 });

const volumeFt3 = example.volumeFt3;
const volumeYd3 = example.volumeYd3;
const volumeYd3WithWaste = volumeYd3 * 1.05; // 5% waste
const bags80Lb = Math.ceil((volumeFt3 * 1.05) / 0.60);
const bags60Lb = Math.ceil((volumeFt3 * 1.05) / 0.45);

export default function Example() {
  return (
    <section
      className="w-full overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm"
      aria-labelledby="concrete-calculator-example"
    >
      <div className="border-b border-slate-100 px-5 py-5 sm:px-7">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-600">
          Worked Example
        </p>

        <h2
          id="concrete-calculator-example"
          className="mt-1 text-2xl font-black tracking-tight text-slate-950 sm:text-3xl"
        >
          Concrete Calculation Example
        </h2>

        <p className="mt-1 max-w-2xl text-sm leading-6 text-slate-500 sm:text-base">
          Learn how to estimate concrete volume and material quantities
          for a standard residential slab (10×12 ft, 4 in thick) using US customary units,
          ready-mix delivery, and premix bag counts with waste allowances.
        </p>
      </div>

      <div className="px-5 py-5 sm:px-7 sm:py-7">
        <h3 className="text-lg font-black text-slate-900 sm:text-xl">
          Example Inputs
        </h3>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <InputItem label="Concrete Form" value="Slab" />
          <InputItem label="Length" value="10 ft" />
          <InputItem label="Width" value="12 ft" />
          <InputItem label="Thickness" value="4 in" />
          <InputItem label="Waste Allowance" value="5% – 10%" />
          <InputItem label="Delivery / Material Mode" value="Ready-Mix (yd³) & Premix Bags (80 lb / 60 lb)" />
        </div>

        <div className="mt-7">
          <h3 className="text-lg font-black text-slate-900 sm:text-xl">
            Step-by-Step Calculation
          </h3>

          <div className="mt-4 space-y-3">
            <ExampleStep
              number="1"
              title="Calculate wet concrete volume"
              formula={`10 ft × 12 ft × (4 in ÷ 12) = ${volumeFt3.toFixed(1)} ft³`}
            />

            <ExampleStep
              number="2"
              title="Convert to cubic yards for ready-mix delivery"
              formula={`${volumeFt3.toFixed(1)} ft³ ÷ 27 = ${volumeYd3.toFixed(3)} yd³`}
            />

            <ExampleStep
              number="3"
              title="Add waste allowance (5% to 10% recommended)"
              formula={`${volumeYd3.toFixed(3)} yd³ × 1.05 (5% waste) = ${volumeYd3WithWaste.toFixed(3)} yd³ (Recommended order: ~1.6 yd³)`}
            />

            <ExampleStep
              number="4"
              title="Estimate 80-lb premix bags (Yields ≈ 0.60 ft³ per bag)"
              formula={`(${volumeFt3.toFixed(1)} ft³ × 1.05) ÷ 0.60 = 70.0 bags → ${bags80Lb} bags`}
            />

            <ExampleStep
              number="5"
              title="Estimate 60-lb premix bags (Yields ≈ 0.45 ft³ per bag)"
              formula={`(${volumeFt3.toFixed(1)} ft³ × 1.05) ÷ 0.45 = 93.3 bags → ${bags60Lb} bags`}
            />

            <ExampleStep
              number="6"
              title="Metric / Nominal Mix Mode (optional) — Site-Mix / Portland Cement Alternative"
              formula={`Dry volume: ${example.dryVolume.toFixed(3)} m³ | 1:2:4 mix ratio | Cement: ${example.cementBags} bags (94 lb)`}
            />
          </div>
        </div>

        <p className="mt-5 text-sm leading-7 text-slate-600">
          Ready-mix concrete is typically ordered in cubic yards (rounded to the nearest quarter or half yard), while bags of premix concrete (80 lb or 60 lb) are ideal for smaller pads and walkways. Always include a 5% to 10% waste allowance for uneven subgrades, form deflection, and spills.
        </p>

        <div className="mt-7 rounded-2xl bg-blue-50 p-5">
          <h3 className="text-lg font-black text-slate-900 sm:text-xl">
            Estimated Result
          </h3>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <ResultItem
              label="Ready-Mix Volume (Exact)"
              value={`${volumeYd3.toFixed(3)} yd³ (${volumeFt3.toFixed(1)} ft³)`}
            />

            <ResultItem
              label="Recommended Ready-Mix Order (5% Waste)"
              value={`${volumeYd3WithWaste.toFixed(3)} yd³ (~1.6 yd³)`}
            />

            <ResultItem
              label="80-lb Premix Bags (with 5% waste)"
              value={`${bags80Lb} bags`}
            />

            <ResultItem
              label="60-lb Premix Bags (with 5% waste)"
              value={`${bags60Lb} bags`}
            />

            <ResultItem
              label="Metric / Nominal Mix Mode (optional)"
              value={`${example.cementBags} bags (94 lb cement) | ${example.sandYd3.toFixed(3)} yd³ sand | ${example.aggregateYd3.toFixed(3)} yd³ aggregate`}
            />

            <ResultItem
              label="Mixing Water"
              value={`${example.waterGallons.toFixed(1)} US gal (${example.water.toFixed(1)} L)`}
            />
          </div>
        </div>

        <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-5">
          <h3 className="text-base font-bold text-amber-900 sm:text-lg">
            Important
          </h3>

          <p className="mt-2 text-sm leading-6 text-amber-800 sm:text-base">
            This is an illustrative material estimate for standard US construction projects. Ready-mix quantities should be confirmed with your local concrete supplier, and premix bag counts include a 5% waste allowance. The metric 1:2:4 nominal mix mode is available as an optional reference for site-mixed batches.
          </p>
        </div>
      </div>
    </section>
  );
}

function InputItem({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white px-4 py-3">
      <p className="text-xs font-medium text-slate-500">
        {label}
      </p>

      <p className="mt-1 text-base font-bold text-slate-900">
        {value}
      </p>
    </div>
  );
}

function ExampleStep({
  number,
  title,
  formula,
}: {
  number: string;
  title: string;
  formula: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:p-5">
      <div className="flex gap-3">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-100 text-xs font-bold text-blue-700">
          {number}
        </div>

        <div className="min-w-0 flex-1">
          <h4 className="text-sm font-bold text-slate-900 sm:text-base">
            {title}
          </h4>

          <div className="mt-2 overflow-hidden rounded-xl border border-slate-200 bg-white px-3 py-2.5">
            <code className="block whitespace-normal break-words text-sm font-semibold leading-6 text-blue-700 sm:text-base">
              {formula}
            </code>
          </div>
        </div>
      </div>
    </div>
  );
}

function ResultItem({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-xl border border-blue-100 bg-white px-4 py-3">
      <p className="text-xs font-medium text-slate-500">
        {label}
      </p>

      <p className="mt-1 text-base font-black text-slate-900 sm:text-lg">
        {value}
      </p>
    </div>
  );
}
