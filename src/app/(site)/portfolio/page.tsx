import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import PortfolioGallery from "@/components/portfolio/PortfolioGallery";
import { prisma } from "@/lib/db";
import { assetUrl } from "@/lib/site";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Concrete Projects in Baldivis & Perth's South Metro | Complete Concrete WA",
  description:
    "Recent exposed aggregate driveways, alfresco areas, pool surrounds and paving projects across Baldivis and Perth's south metro by Complete Concrete WA.",
  openGraph: {
    title: "Concrete Projects in Baldivis & Perth's South Metro | Complete Concrete WA",
    description:
      "Recent exposed aggregate driveways, alfresco areas, pool surrounds and paving projects across Baldivis and Perth's south metro by Complete Concrete WA.",
    images: [assetUrl("/assets/hero-poster.jpg")],
  },
};

type PortfolioPageProps = {
  searchParams: Promise<{ filter?: string | string[] }>;
};

export default async function PortfolioPage({ searchParams }: PortfolioPageProps) {
  const { filter } = await searchParams;
  const items = await prisma.portfolioItem.findMany({
    orderBy: [{ createdAt: "desc" }, { id: "desc" }],
    select: { id: true, title: true, category: true, imageUrl: true },
  });
  const initialFilter = typeof filter === "string" ? filter : undefined;

  return (
    <>
      <section className="relative isolate overflow-hidden bg-ink text-white">
        <div className="mx-auto max-w-7xl px-5 py-24 sm:py-32 lg:px-8 lg:py-40">
          <h1
            className="hero-reveal max-w-4xl font-display text-4xl font-normal uppercase tracking-tight sm:text-5xl lg:text-6xl"
            style={{ "--d": "120ms" } as CSSProperties}
          >
            Our Work
          </h1>
          <p
            className="hero-reveal mt-5 max-w-2xl text-base leading-7 text-white/70 sm:text-lg"
            style={{ "--d": "220ms" } as CSSProperties}
          >
            Driveways, aggregate finishes, alfresco areas, pool surrounds and paving across Baldivis and
            Perth&apos;s south metro.
          </p>
        </div>
      </section>

      <section className="bg-white py-24 sm:py-32 lg:py-40">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div data-reveal className="opacity-0 translate-y-8 transition-all duration-700 ease-out">
            <h2 className="font-display text-3xl font-normal tracking-tight text-ink sm:text-4xl lg:text-5xl">
              Recent Concrete Projects
            </h2>
          </div>

          <div data-reveal className="opacity-0 translate-y-8 transition-all duration-700 ease-out">
            <PortfolioGallery items={items} initialFilter={initialFilter} />
          </div>
        </div>
      </section>

      <section className="bg-ink py-24 text-white sm:py-28">
        <div
          data-reveal
          className="mx-auto max-w-3xl px-5 text-center opacity-0 translate-y-8 transition-all duration-700 ease-out"
        >
          <h2 className="font-display text-3xl font-normal tracking-tight sm:text-4xl">
            Ready to Start Your Concrete Project?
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
