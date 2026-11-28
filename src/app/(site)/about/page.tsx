import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { assetUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Complete Concrete WA | Baldivis & Perth's South Metro",
  description:
    "Meet Matt and the team behind Complete Concrete WA — an owner-led concrete crew in Baldivis with a 5.0 Google rating, working across Perth's south metro for more than a decade.",
  openGraph: {
    title: "About Complete Concrete WA | Baldivis & Perth's South Metro",
    description:
      "Meet Matt and the team behind Complete Concrete WA — an owner-led concrete crew in Baldivis with a 5.0 Google rating, working across Perth's south metro for more than a decade.",
    images: [assetUrl("/assets/work/alfresco-honed-aggregate.jpg")],
  },
};

const stats = [
  { value: "5.0", label: "Google rating" },
  { value: "16", label: "Five-star Google reviews" },
  { value: "10+", label: "Years pouring concrete" },
  { value: "Local", label: "Baldivis based & operated" },
];

export default function AboutPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-ink text-white">
        <div className="mx-auto max-w-7xl px-5 py-24 sm:py-32 lg:px-8 lg:py-40">
          <h1
            className="hero-reveal max-w-4xl font-display text-4xl font-normal uppercase tracking-tight sm:text-5xl lg:text-6xl"
            style={{ "--d": "120ms" } as CSSProperties}
          >
            About Complete Concrete WA
          </h1>
          <p
            className="hero-reveal mt-5 max-w-2xl text-base leading-7 text-white/70 sm:text-lg"
            style={{ "--d": "220ms" } as CSSProperties}
          >
            Owner-led concrete work built on straight answers, careful preparation and a finish we are
            proud to put our name on.
          </p>
        </div>
      </section>

      <section className="bg-white py-24 sm:py-32 lg:py-40">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-20">
            <div data-reveal className="opacity-0 translate-y-8 transition-all duration-700 ease-out">
              <h2 className="max-w-xl font-display text-3xl font-normal tracking-tight text-ink sm:text-4xl lg:text-5xl">
                Meet Matt &amp; the team
              </h2>
              <p className="mt-6 max-w-xl text-base leading-8 text-slate-600">
                Complete Concrete WA is owned and run by Matt, with a small, experienced crew — including
                Jacko and Eamon, who customers mention by name in their reviews. Based in Baldivis, the
                team works across Perth&apos;s southern suburbs and has been pouring concrete for more
                than a decade.
              </p>
              <p className="mt-5 max-w-xl text-base leading-8 text-slate-600">
                Matt leads every project from the first site visit to the final clean-up. That means the
                person who quotes the job is the person on site when it is poured — checking levels,
                answering questions and making sure the finish is right before the truck leaves.
              </p>
              <p className="mt-5 max-w-xl text-base leading-8 text-slate-600">
                The work covers the full range: exposed and honed aggregate driveways, standard concrete
                and crossovers, alfresco areas and pool surrounds, paths and stepping stones, shed slabs
                and limestone paving. Many customers come back for a second project, or recommend us to
                a neighbour — the reviews are full of people asking who did the driveway.
              </p>
            </div>

            <figure
              data-reveal
              className="relative opacity-0 translate-y-8 transition-all duration-700 delay-100 ease-out"
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-ink">
                <img
                  src={assetUrl("/assets/work/alfresco-honed-aggregate.jpg")}
                  alt="Honed aggregate alfresco floor finished by Complete Concrete WA in Baldivis"
                  width={1600}
                  height={1949}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="mt-4 text-sm text-slate-500">
                A honed aggregate alfresco floor — the kind of finish the team is known for.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="bg-ink py-24 text-white sm:py-32 lg:py-40">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div data-reveal className="opacity-0 translate-y-8 transition-all duration-700 ease-out">
            <h2 className="font-display text-3xl font-normal tracking-tight sm:text-4xl lg:text-5xl">
              Trusted, Local &amp; 5-Star Rated
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-7 text-white/60">
              Serving Baldivis, Rockingham, Kwinana, Wellard, Secret Harbour and the surrounding south
              metro communities.
            </p>
          </div>
          <div className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                data-reveal
                className="opacity-0 translate-y-8 transition-all duration-700 ease-out"
              >
                <p className="font-display text-5xl text-accent">{stat.value}</p>
                <p className="mt-2 text-sm font-semibold text-white">{stat.label}</p>
              </div>
            ))}
          </div>
          <p className="mt-10 text-xs text-white/40">
            Based on Complete Concrete WA&apos;s Google Maps profile, November 2026.
          </p>
          <div className="mt-14 text-center">
            <Link
              href="/contact#contact-form"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-8 py-4 text-sm font-semibold text-ink transition hover:bg-accent-light focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              Get a Quote
              <svg className="h-4 w-4" aria-hidden="true"><use href="#icon-arrow" /></svg>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
