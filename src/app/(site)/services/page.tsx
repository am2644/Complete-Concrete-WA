import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { assetUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Concrete Services in Baldivis & Perth's South Metro | Complete Concrete WA",
  description:
    "Exposed and honed aggregate driveways, standard concrete, alfresco areas, pool surrounds, paths, stepping stones, shed slabs and limestone paving across Baldivis and Perth's south metro.",
  openGraph: {
    title: "Concrete Services in Baldivis & Perth's South Metro | Complete Concrete WA",
    description:
      "Exposed and honed aggregate driveways, standard concrete, alfresco areas, pool surrounds, paths, stepping stones, shed slabs and limestone paving across Baldivis and Perth's south metro.",
    images: [assetUrl("/assets/hero-poster.jpg")],
  },
};

const PROCESS = [
  "Site Visit & Quote",
  "Set-out & Preparation",
  "Pour & Finish",
  "Clean-up & Aftercare",
];

export default function ServicesPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-ink text-white">
        <div className="mx-auto max-w-7xl px-5 py-24 sm:py-32 lg:px-8 lg:py-40">
          <h1
            className="hero-reveal max-w-4xl font-display text-4xl font-normal uppercase tracking-tight sm:text-5xl lg:text-6xl"
            style={{ "--d": "120ms" } as CSSProperties}
          >
            Concrete Services in Baldivis
          </h1>
          <p
            className="hero-reveal mt-5 max-w-2xl text-base leading-7 text-white/70 sm:text-lg"
            style={{ "--d": "220ms" } as CSSProperties}
          >
            Exposed and honed aggregate, driveways, alfresco areas, pool surrounds, paths and slabs —
            handled from the first site visit through to the final finish.
          </p>
        </div>
      </section>

      <section id="driveways" className="scroll-mt-24 bg-white py-24 sm:py-32 lg:py-40">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-20">
            <div data-reveal className="opacity-0 translate-y-8 transition-all duration-700 ease-out">
              <h2 className="max-w-xl font-display text-3xl font-normal tracking-tight text-ink sm:text-4xl lg:text-5xl">
                Driveways &amp; Crossovers
              </h2>
              <p className="mt-6 max-w-lg text-base leading-8 text-slate-600">
                Exposed aggregate and standard concrete driveways for new builds and existing homes.
                Each one is set out around your garage, the crossover and the street grade, with falls
                planned so water never ponds against the house.
              </p>
              <p className="mt-5 max-w-lg text-base leading-8 text-slate-600">
                Choose from grey, brown or charcoal stone blends, add a contrasting border, or keep it
                simple with a broomed standard finish. We will talk through what suits the block — and
                what your local council or estate requires at the crossover.
              </p>
            </div>
            <div
              data-reveal
              className="opacity-0 translate-y-8 transition-all duration-700 delay-100 ease-out"
            >
              <img
                src={assetUrl("/assets/work/driveway-exposed-aggregate.jpg")}
                alt="Exposed aggregate driveway for a new home in Baldivis with clean saw-cut borders"
                width="1600"
                height="948"
                loading="lazy"
                className="aspect-[4/3] w-full rounded-3xl object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section id="aggregate" className="scroll-mt-24 bg-mist py-24 sm:py-32 lg:py-40">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-20">
            <div
              data-reveal
              className="opacity-0 translate-y-8 transition-all duration-700 ease-out lg:order-2"
            >
              <h2 className="max-w-xl font-display text-3xl font-normal tracking-tight text-ink sm:text-4xl lg:text-5xl">
                Exposed &amp; Honed Aggregate
              </h2>
              <p className="mt-6 max-w-lg text-base leading-8 text-slate-600">
                Exposed aggregate brings the stone to the surface for a tough, grippy finish that shrugs
                off tyre marks and Perth summers. Honed aggregate keeps the stone look but grinds the
                surface flat — the go-to choice for alfresco floors and pool surrounds where bare feet
                rule.
              </p>
              <p className="mt-5 max-w-lg text-base leading-8 text-slate-600">
                The finish is only as good as the wash and the prep. Stone blends are washed back
                evenly, borders are formed straight, and joints are placed so the surface keeps its
                lines for years.
              </p>
            </div>
            <figure
              data-reveal
              className="rounded-3xl bg-ink p-8 text-white opacity-0 translate-y-8 transition-all duration-700 delay-100 ease-out sm:p-10 lg:order-1"
            >
              <span className="flex gap-0.5 text-accent" role="img" aria-label="5 out of 5 stars">
                <svg className="h-5 w-5" aria-hidden="true"><use href="#icon-star" /></svg>
                <svg className="h-5 w-5" aria-hidden="true"><use href="#icon-star" /></svg>
                <svg className="h-5 w-5" aria-hidden="true"><use href="#icon-star" /></svg>
                <svg className="h-5 w-5" aria-hidden="true"><use href="#icon-star" /></svg>
                <svg className="h-5 w-5" aria-hidden="true"><use href="#icon-star" /></svg>
              </span>
              <blockquote className="mt-6 font-display text-2xl font-normal leading-9">
                “Perfectly laid exposed aggregate — couldn&apos;t be happier with the finish.”
              </blockquote>
              <figcaption className="mt-6 text-xs font-semibold uppercase tracking-[0.14em] text-white/50">
                Kyle Nesbitt · Google review
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section id="outdoor" className="scroll-mt-24 bg-white py-24 sm:py-32 lg:py-40">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-20">
            <div data-reveal className="opacity-0 translate-y-8 transition-all duration-700 ease-out">
              <h2 className="max-w-xl font-display text-3xl font-normal tracking-tight text-ink sm:text-4xl lg:text-5xl">
                Alfresco, Patios &amp; Pool Surrounds
              </h2>
              <p className="mt-6 max-w-lg text-base leading-8 text-slate-600">
                Outdoor living is where a good concrete finish earns its keep. Honed aggregate floors
                feel like an extension of the living room, limestone paving warms up an alfresco, and
                textured aggregate around a pool stays grippy with wet feet and stays cool enough to
                walk on.
              </p>
              <p className="mt-5 max-w-lg text-base leading-8 text-slate-600">
                We set out around existing posts, walls and pool coping, plan falls away from the house,
                and finish edges cleanly so the new slab looks like it was always part of the plan.
              </p>
            </div>
            <div
              data-reveal
              className="opacity-0 translate-y-8 transition-all duration-700 delay-100 ease-out"
            >
              <img
                src={assetUrl("/assets/work/pool-surround-honed-aggregate.jpg")}
                alt="Honed aggregate pool surround with light grey finish and timber batten fence"
                width="1556"
                height="1840"
                loading="lazy"
                className="aspect-[4/3] w-full rounded-3xl object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section id="paths" className="scroll-mt-24 bg-mist py-24 sm:py-32 lg:py-40">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-20">
            <div
              data-reveal
              className="opacity-0 translate-y-8 transition-all duration-700 ease-out lg:order-2"
            >
              <h2 className="max-w-xl font-display text-3xl font-normal tracking-tight text-ink sm:text-4xl lg:text-5xl">
                Paths, Walkways &amp; Shed Slabs
              </h2>
              <p className="mt-6 max-w-lg text-base leading-8 text-slate-600">
                Side paths, stepping stone runs, shed slabs and garage pads are the small jobs that make
                a property work. They still get the same preparation as a full driveway: compacted
                base, sensible levels and falls, and edges formed straight.
              </p>
              <p className="mt-5 max-w-lg text-base leading-8 text-slate-600">
                Stepping stones are bedded so they stay put, paths are sized for bins and foot traffic,
                and shed slabs sit above the surrounding ground so water keeps away from the structure.
              </p>
            </div>
            <div
              data-reveal
              className="opacity-0 translate-y-8 transition-all duration-700 delay-100 ease-out lg:order-1"
            >
              <img
                src={assetUrl("/assets/work/walkway-cream-aggregate.jpg")}
                alt="Cream exposed aggregate walkway running between a brick home and Colorbond fence"
                width="1600"
                height="1471"
                loading="lazy"
                className="aspect-[4/3] w-full rounded-3xl object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-24 sm:py-32 lg:py-40">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div data-reveal className="opacity-0 translate-y-8 transition-all duration-700 ease-out">
            <h2 className="font-display text-3xl font-normal tracking-tight text-ink sm:text-4xl lg:text-5xl">
              Our Process
            </h2>
          </div>
          <ol className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS.map((step, index) => (
              <li
                key={step}
                data-reveal
                className="opacity-0 translate-y-8 transition-all duration-700 ease-out"
              >
                <span className="font-display text-2xl text-accent-dark">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p className="mt-3 font-display text-xl text-ink">{step}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-ink py-24 text-white sm:py-28">
        <div
          data-reveal
          className="mx-auto max-w-3xl px-5 text-center opacity-0 translate-y-8 transition-all duration-700 ease-out"
        >
          <h2 className="font-display text-3xl font-normal tracking-tight sm:text-4xl">
            Ready to Pour Your Next Project?
          </h2>
          <Link
            href="/contact#contact-form"
            className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-accent px-8 py-4 text-sm font-semibold text-ink transition hover:bg-accent-light focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            Get a Quote
            <svg className="h-4 w-4" aria-hidden="true"><use href="#icon-arrow" /></svg>
          </Link>
        </div>
      </section>
    </>
  );
}
