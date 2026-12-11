import PageContents from "../../../components/PageContents";
import CalculatorStructuredData from "../../../components/CalculatorStructuredData";
import CalculatorReading from "../../../components/CalculatorReading";
import type { Metadata } from "next";
import AreaCalculator from "./AreaCalculator";
import AreaGuide from "./AreaGuide";
import { areaFaqs } from "./reference";

const description = "Calculate area instantly for rectangles, circles, triangles & irregular rooms. Get sq ft, acres, sq yards & m² with add/subtract sections—free, no signup.";

export const metadata: Metadata = {
  title: "Free Area Calculator: Square Feet, Acres & 8 Shapes",
  description,
  keywords: [
    "area calculator",
    "calculate area",
    "area calculation",
    "area formula",
    "square feet area calculator",
    "square meter area calculator",
    "rectangle area calculator",
    "square area calculator",
    "circle area calculator",
    "triangle area calculator",
    "trapezoid area calculator",
    "floor area calculator",
    "room area calculator",
    "land area calculator",
    "construction area calculator",
  ],
  alternates: {
    canonical: "/calculators/area",
  },
  openGraph: {
    title: "Free Area Calculator: Square Feet, Acres & 8 Shapes",
    description,
    url: "https://www.cornerspan.com/calculators/area",
    type: "website",
    images: [
      {
        url: "/cornerspan-area-calculator-hero.webp",
        width: 1672,
        height: 941,
        alt: "CornerSpan Area Calculator",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Area Calculator: Square Feet, Acres & 8 Shapes",
    description,
    images: ["/cornerspan-area-calculator-hero.webp"],
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: areaFaqs.map(faq => ({
    "@type": "Question", name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
};

const conversionRows = [
  ["1 square foot (sq ft)", "144 square inches (sq in)"],
  ["1 square yard (sq yd)", "9 square feet"],
  ["1 square meter (sq m)", "10.7639 square feet"],
  ["1 acre", "43,560 square feet (approximately 4,046.86 sq m)"],
  ["1 hectare", "2.47105 acres (approximately 107,639 sq ft)"],
];

const roomRows = [
  ["Small bedroom", "10 ft × 10 ft", "100 sq ft", "9.29 m²"],
  ["Standard bedroom", "12 ft × 12 ft", "144 sq ft", "13.38 m²"],
  ["Master bedroom", "14 ft × 16 ft", "224 sq ft", "20.81 m²"],
  ["One-car garage", "12 ft × 22 ft", "264 sq ft", "24.53 m²"],
  ["Two-car garage", "20 ft × 20 ft", "400 sq ft", "37.16 m²"],
  ["Patio or deck", "12 ft × 15 ft", "180 sq ft", "16.72 m²"],
];

function ResponsiveTable({
  headers,
  rows,
}: {
  headers: string[];
  rows: string[][];
}) {
  return (
    <div className="mt-5 overflow-x-auto rounded-xl border border-slate-200">
      <table className="w-full min-w-[440px] border-collapse text-left text-sm">
        <thead className="bg-slate-100">
          <tr>
            {headers.map((header) => (
              <th
                key={header}
                scope="col"
                className="border-b border-slate-200 px-4 py-3 font-bold text-slate-900"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rowIndex) => (
            <tr
              key={row[0]}
              className={rowIndex % 2 === 0 ? "bg-white" : "bg-slate-50"}
            >
              {row.map((cell, cellIndex) => (
                <td
                  key={`${row[0]}-${cellIndex}`}
                  className="border-b border-slate-100 px-4 py-3 leading-6 text-slate-700 last:border-b-0"
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function AreaPage() {
  return (
    <>
      <CalculatorStructuredData name="Area Calculator" path="/calculators/area" description={metadata.description ?? undefined} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c"),
        }}
      />

      <AreaCalculator />
      <div className="px-4 sm:px-6"><PageContents items={[["area-mode", "Use the calculator"], ["area-formulas", "8 shape formulas"], ["measure-irregular-area", "Irregular rooms"], ["area-to-materials", "Material estimates"], ["land-area-limits", "Land area and acres"], ["area-faq", "FAQs"], ["area-conversion-heading", "Unit conversion chart"], ["typical-room-sizes-heading", "Example dimensions"]]} /></div>
      <AreaGuide />

      <div className="mx-auto max-w-4xl px-5 pb-10 sm:px-6">
        {/* Quick Unit Conversion Chart */}
        <section
          aria-labelledby="area-conversion-heading"
          className="mt-8 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8"
        >
          <h2
            id="area-conversion-heading"
            className="scroll-mt-28 text-2xl font-black text-slate-950"
          >
            Quick Unit Conversion Chart
          </h2>

          <p className="mt-3 leading-7 text-slate-600">
            Use these common area conversions when measuring rooms,
            floors, construction surfaces and land. The equivalent values
            help you compare measurements in square feet, square meters,
            square yards and larger land-area units.
          </p>

          <ResponsiveTable
            headers={["From Unit", "Equivalent Area"]}
            rows={conversionRows}
          />

          <p className="mt-4 text-sm leading-6 text-slate-500">
            Values are rounded where indicated. One acre equals exactly
            43,560 square feet, and one hectare equals exactly 10,000
            square meters.
          </p>
        </section>

        {/* Typical Room and Space Sizes */}
        <section
          aria-labelledby="typical-room-sizes-heading"
          className="mt-8 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8"
        >
          <h2
            id="typical-room-sizes-heading"
            className="scroll-mt-28 text-2xl font-black text-slate-950"
          >
            Example Room &amp; Space Dimensions
          </h2>

          <p className="mt-3 leading-7 text-slate-600">
            The following examples show how room and outdoor-space
            dimensions translate into square footage and square meters.
            Actual dimensions vary by building, layout and intended use.
          </p>

          <ResponsiveTable
            headers={[
              "Room or Space",
              "Example Dimensions",
              "Area (sq ft)",
              "Area (m²)",
            ]}
            rows={roomRows}
          />

          <p className="mt-4 text-sm leading-6 text-slate-500">
            These are illustrative examples, not mandatory building
            standards. Measure the actual space before estimating
            flooring, paint or other construction materials.
          </p>

          <p className="mt-4 leading-7 text-slate-600">
            To calculate the floor area of a room, multiply its length
            by its width. For direct room measurements and square-foot
            calculations, use the{" "}
            <a
              href="/calculators/square-footage"
              className="font-semibold text-blue-700 underline underline-offset-2 hover:text-blue-800"
            >
              Square Footage Calculator
            </a>
            .
          </p>
        </section>

        {/* Existing related calculator links */}
        <section className="mt-8">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <h2 id="related-construction-calculators" className="scroll-mt-28 text-2xl font-black text-slate-950">
              Related Construction Calculators
            </h2>

            <p className="mt-3 text-base leading-7 text-slate-600">
              Use area calculations as a starting point for estimating
              material coverage and quantities for your construction
              project.
            </p>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <a
                href="/calculators/square-footage"
                className="rounded-xl border border-slate-200 p-4 font-semibold text-blue-700 transition hover:bg-slate-50"
              >
                Square Footage Calculator
              </a>

              <a
                href="/calculators/concrete"
                className="rounded-xl border border-slate-200 p-4 font-semibold text-blue-700 transition hover:bg-slate-50"
              >
                Concrete Calculator
              </a>

              <a
                href="/calculators/paint"
                className="rounded-xl border border-slate-200 p-4 font-semibold text-blue-700 transition hover:bg-slate-50"
              >
                Paint Calculator
              </a>

              <a
                href="/calculators/tile"
                className="rounded-xl border border-slate-200 p-4 font-semibold text-blue-700 transition hover:bg-slate-50"
              >
                Tile Calculator
              </a>

              <a
                href="/calculators/paver"
                className="rounded-xl border border-slate-200 p-4 font-semibold text-blue-700 transition hover:bg-slate-50"
              >
                Paver Calculator
              </a>

              <a
                href="/calculators/fence"
                className="rounded-xl border border-slate-200 p-4 font-semibold text-blue-700 transition hover:bg-slate-50"
              >
                Fence Calculator
              </a>
            </div>
          </div>
        </section>
      </div>
    <CalculatorReading href="/calculators/area" />
      </>
  );
}

