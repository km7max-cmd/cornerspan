import type { Metadata } from "next";
import Link from "next/link";
import { blogPosts } from "../../data/blog";

export const metadata: Metadata = {
  title: "Construction Articles & Guides",
  description:
    "Practical construction articles and guides covering all 14 calculators, with US-unit worked examples, material quantities, ordering tips and cost calculations.",
  alternates: {
    canonical: "https://www.cornerspan.com/blog",
  },
  openGraph: {
    title: "Construction Articles & Guides",
    description:
      "Practical construction articles and guides covering all 14 calculators, with US-unit worked examples, material quantities, ordering tips and cost calculations.",
    url: "https://www.cornerspan.com/blog",
  },
  robots: {
    index: true,
    follow: true,
  },
};

type Article = {
  title: string;
  description: string;
  category: string;
  href: string;
  image?: string;
  publishedAt: string;
  modifiedAt?: string;
  type: "concrete" | "brick" | "square" | "materials";
};

const articles: Article[] = [...blogPosts]
  .sort(
    (a, b) =>
      new Date(b.publishedAt).getTime() -
      new Date(a.publishedAt).getTime()
  )
  .map((post) => {
    const category = post.category.toLowerCase();

    const type: Article["type"] = category.includes("concrete")
      ? "concrete"
      : category.includes("measurement") ||
          category.includes("area")
        ? "square"
        : category.includes("brick") ? "brick" : "materials";

    return {
      title: post.title,
      description: post.description,
      category: post.category,
      href: `/blog/${post.slug}`,
      image: post.image,
      publishedAt: post.publishedAt,
      modifiedAt: post.modifiedAt,
      type,
    };
  });

const relatedGuides = [
  {
    title: "US Brick Sizes & Dimensions Chart",
    description:
      "Compare common US brick dimensions, mortar joints and approximate bricks per square foot.",
    href: "/guides/us-brick-sizes",
  },
  {
    title: "Concrete Volume Takeoff",
    description:
      "Record pour sections, openings, deeper strips and varying depths on a quantity sheet.",
    href: "/guides/concrete-volume",
  },
  {
    title: "Brick Takeoff Worksheet",
    description:
      "Track wall faces, opening deductions, product groups and packaging on one takeoff.",
    href: "/guides/brick-calculation",
  },
  {
    title: "Steel Weight Guide",
    description:
      "Learn the standard steel weight formula and how diameter and length affect rebar weight.",
    href: "/guides/steel-weight",
  },
];

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero */}
      <section className="border-b border-slate-200 bg-gradient-to-b from-blue-50 to-white">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
          <div className="max-w-4xl">
            <div className="mb-4 inline-flex items-center rounded-full border border-blue-100 bg-white px-4 py-2 text-sm font-semibold text-blue-700 shadow-sm">
              <span className="mr-2 h-2 w-2 rounded-full bg-emerald-500" />
              CornerSpan Construction Resources
            </div>

            <h1 className="text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
              Construction
              <span className="block text-blue-600">
                Articles &amp; Guides
              </span>
            </h1>

            <p className="mt-5 max-w-3xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
              Worked project examples showing what changes a material order: depth, coverage, openings, product size and whole-pack rounding. Replace the stated assumptions with your own measurements and supplier information.
            </p>
          </div>
        </div>
      </section>

      {/* Automatically generated article cards */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="max-w-3xl">
          <h2 className="text-2xl font-bold text-slate-950 sm:text-3xl">
            Latest Construction Articles
          </h2>

          <p className="mt-2 text-sm leading-6 text-slate-600 sm:text-base">
            Compare the measured requirement with the quantity you actually purchase.
          </p>
        </div>

        {articles.length === 0 ? (
          <p className="mt-7 rounded-2xl border border-slate-200 bg-white p-6 text-slate-600">
            New construction articles will appear here.
          </p>
        ) : (
          <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => (
              <article
                key={article.href}
                className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
              >
                <Link
                  href={article.href}
                  className="block h-full"
                >
                  {article.image && (
                    <div className="relative aspect-video w-full overflow-hidden rounded-t-2xl bg-slate-100">
                      <img
                        src={article.image}
                        alt={article.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                  )}

                  <div className="p-4 sm:p-5">
                    <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
                      {article.category}
                    </span>

                    <h3 className="mt-2 text-lg font-bold leading-6 text-slate-950">
                      {article.title}
                    </h3>

                    <p className="mt-2 text-xs font-medium text-slate-500">
                      By Krish · Updated <time dateTime={article.modifiedAt || article.publishedAt}>{new Date(`${article.modifiedAt || article.publishedAt}T12:00:00Z`).toLocaleDateString('en-US',{year:'numeric',month:'long',day:'numeric',timeZone:'UTC'})}</time>
                    </p>

                    <p className="mt-2 text-sm leading-6 text-slate-600">
                      {article.description}
                    </p>

                    <span className="mt-4 inline-flex items-center text-sm font-bold text-blue-600">
                      Read Article
                      <span className="ml-1 transition-transform group-hover:translate-x-1">
                        →
                      </span>
                    </span>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* How to use resources */}
      <section className="border-y border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
            <div>
              <p className="text-sm font-bold uppercase tracking-wide text-blue-600">
                How to use these resources
              </p>

              <h2 className="mt-2 text-2xl font-black text-slate-950 sm:text-3xl">
                Understand the method before estimating materials
              </h2>

              <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
                Construction estimates depend on project dimensions,
                units and material assumptions. Understanding the
                calculation helps you check whether the inputs make sense.
              </p>

              <div className="mt-6 space-y-5">
                <div>
                  <h3 className="font-bold text-slate-950">
                    1. Measure the project
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-slate-600">
                    Record the length, width, height or thickness
                    required for the material you are estimating.
                  </p>
                </div>

                <div>
                  <h3 className="font-bold text-slate-950">
                    2. Keep units consistent
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-slate-600">
                    Convert feet, inches, meters or millimeters
                    before applying a formula.
                  </p>
                </div>

                <div>
                  <h3 className="font-bold text-slate-950">
                    3. Apply the correct formula
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-slate-600">
                    Concrete volume, brick quantity, square footage
                    and steel weight each require appropriate methods.
                  </p>
                </div>

                <div>
                  <h3 className="font-bold text-slate-950">
                    4. Check material coverage
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-slate-600">
                    Consider cuts, breakage, product specifications
                    and the project's material requirements.
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-blue-100 bg-blue-50 p-6 sm:p-8">
              <h2 className="text-xl font-black text-slate-950 sm:text-2xl">
                Popular calculation topics
              </h2>

              <div className="mt-5 grid gap-3">
                <Link
                  href="/calculators/concrete"
                  className="rounded-xl border border-white bg-white p-4 text-sm font-bold text-slate-900 shadow-sm hover:border-blue-200 hover:text-blue-600"
                >
                  Concrete volume and material estimates →
                </Link>

                <Link
                  href="/calculators/brick"
                  className="rounded-xl border border-white bg-white p-4 text-sm font-bold text-slate-900 shadow-sm hover:border-blue-200 hover:text-blue-600"
                >
                  Brick quantity, mortar and cost →
                </Link>

                <Link
                  href="/calculators/square-footage"
                  className="rounded-xl border border-white bg-white p-4 text-sm font-bold text-slate-900 shadow-sm hover:border-blue-200 hover:text-blue-600"
                >
                  Square footage and area calculations →
                </Link>

                <Link
                  href="/calculators/steel"
                  className="rounded-xl border border-white bg-white p-4 text-sm font-bold text-slate-900 shadow-sm hover:border-blue-200 hover:text-blue-600"
                >
                  Steel and rebar weight calculations →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Guides */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-wide text-blue-600">
            More resources
          </p>

          <h2 className="mt-2 text-2xl font-black text-slate-950 sm:text-3xl">
            Detailed Construction Guides
          </h2>

          <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base">
            Explore reference guides with formulas, dimensions,
            worked examples and practical notes.
          </p>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {relatedGuides.map((guide) => (
            <Link
              key={guide.href}
              href={guide.href}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md"
            >
              <h3 className="text-lg font-bold text-slate-950">
                {guide.title}
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-600">
                {guide.description}
              </p>

              <span className="mt-4 inline-flex text-sm font-bold text-blue-600">
                Read Guide →
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Calculator CTA */}
      <section className="border-t border-slate-200 bg-slate-950">
        <div className="mx-auto max-w-5xl px-4 py-10 text-center sm:px-6 sm:py-14">
          <h2 className="text-2xl font-black text-white sm:text-3xl">
            Need a calculation instead?
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
            Choose a construction calculator, enter your project
            measurements and review the estimate. Verify important
            construction requirements against project plans and
            product specifications.
          </p>

          <Link
            href="/calculators"
            className="mt-6 inline-flex rounded-xl bg-blue-600 px-6 py-3 text-sm font-bold text-white hover:bg-blue-700"
          >
            Browse All Calculators →
          </Link>
        </div>
      </section>
    </div>
  );
}
