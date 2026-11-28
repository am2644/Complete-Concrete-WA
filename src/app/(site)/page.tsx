import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import QuoteForm from "@/components/ui/QuoteForm";
import ReviewsSwiper from "@/components/ui/ReviewsSwiper";
import { INSTAGRAM_POSTS } from "@/lib/instagram";
import { REVIEWS } from "@/lib/reviews";
import {
  assetUrl,
  EMAIL_DISPLAY,
  EMAIL_MAILTO,
  GOOGLE_REVIEWS_URL,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  MAP_EMBED_URL,
  PHONE_DISPLAY,
  PHONE_HREF,
} from "@/lib/site";

export const metadata: Metadata = {
  title: "Exposed Aggregate Driveways & Concrete in Baldivis | Complete Concrete WA",
  description:
    "Top-rated exposed aggregate and honed aggregate concrete in Baldivis and Perth's south metro. Driveways, alfresco areas, pool surrounds, paths and shed slabs. 5.0 Google rating. Get a free quote.",
  openGraph: {
    title: "Exposed Aggregate Driveways & Concrete in Baldivis | Complete Concrete WA",
    description:
      "Top-rated exposed aggregate and honed aggregate concrete in Baldivis and Perth's south metro. Driveways, alfresco areas, pool surrounds, paths and shed slabs. 5.0 Google rating. Get a free quote.",
    images: [assetUrl("/assets/hero-poster.jpg")],
  },
};

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

const RECENT_PROJECTS = [
  {
    href: "/portfolio/1",
    image: "/assets/work/driveway-exposed-aggregate.jpg",
    alt: "Exposed aggregate driveway in front of a new home in Baldivis with clean borders",
    category: "Driveways",
    title: "Exposed Aggregate Driveway",
  },
  {
    href: "/portfolio/3",
    image: "/assets/work/pool-surround-honed-aggregate.jpg",
    alt: "Honed aggregate concrete pool surround in light grey around a backyard pool",
    category: "Pools & Outdoor",
    title: "Honed Aggregate Pool Surround",
  },
  {
    href: "/portfolio/11",
    image: "/assets/work/alfresco-limestone-paving.jpg",
    alt: "Limestone alfresco paving with outdoor furniture and a stone fireplace",
    category: "Alfresco",
    title: "Limestone Alfresco & Fireplace",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="relative isolate flex min-h-[68svh] items-center overflow-hidden bg-ink text-white">
        <video
          className="hero-video absolute inset-0 -z-10 h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster={assetUrl("/assets/hero-poster.jpg")}
          aria-hidden="true"
          tabIndex={-1}
        >
          <source src={assetUrl("/assets/hero.mp4")} type="video/mp4" />
        </video>
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/85 to-ink/30" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/10 to-ink/30" />

        <div className="mx-auto w-full max-w-7xl px-5 py-28 sm:py-36 lg:px-8 lg:py-40">
          <div className="max-w-5xl">
            <p
              className="hero-reveal mb-6 text-xs font-semibold uppercase tracking-[0.24em] text-accent"
              style={delay(80)}
            >
              Baldivis · Perth South Metro
            </p>
            <h1 className="font-display text-5xl font-medium uppercase leading-[0.98] tracking-tight text-white sm:text-6xl lg:text-7xl xl:text-8xl">
              <span className="hero-word">
                <span className="hero-word-inner" style={delay(160)}>Complete</span>
              </span>{" "}
              <span className="hero-word">
                <span className="hero-word-inner text-accent" style={delay(240)}>Concrete WA</span>
              </span>
            </h1>

            <p
              className="hero-reveal mt-6 max-w-xl text-base leading-7 text-white/80 sm:text-lg"
              style={delay(440)}
            >
              Exposed &amp; honed aggregate driveways, alfresco areas, pool surrounds and paths —
              poured and finished by an owner-led team across Perth&apos;s south metro.
            </p>

            <div
              className="hero-reveal mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
              style={delay(560)}
            >
              <a
                href="#quote"
                className="hero-btn hero-btn-primary inline-flex items-center justify-center gap-2 rounded-full bg-accent px-8 py-4 text-sm font-semibold text-ink hover:bg-accent-light focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                Get a Quote
                <svg className="hero-arrow h-4 w-4" aria-hidden="true"><use href="#icon-arrow" /></svg>
              </a>
              <a
                href={PHONE_HREF}
                className="hero-btn hero-btn-secondary inline-flex items-center justify-center gap-2 rounded-full border border-white/25 px-7 py-4 text-sm font-semibold text-white hover:border-white/50 hover:bg-white/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <svg className="hero-phone-icon h-4 w-4 text-accent" aria-hidden="true">
                  <use href="#icon-phone" />
                </svg>
                Call {PHONE_DISPLAY}
              </a>
            </div>

            <div
              className="hero-reveal mt-9 flex items-center gap-3 text-sm text-white/70"
              style={delay(700)}
            >
              <span className="hero-stars flex gap-0.5 text-accent" role="img" aria-label="5 out of 5 stars">
                <svg className="h-4 w-4" aria-hidden="true"><use href="#icon-star" /></svg>
                <svg className="h-4 w-4" aria-hidden="true"><use href="#icon-star" /></svg>
                <svg className="h-4 w-4" aria-hidden="true"><use href="#icon-star" /></svg>
                <svg className="h-4 w-4" aria-hidden="true"><use href="#icon-star" /></svg>
                <svg className="h-4 w-4" aria-hidden="true"><use href="#icon-star" /></svg>
              </span>
              5.0 on Google · 16 local reviews
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="scroll-mt-24 bg-white py-28 sm:py-32 lg:py-40">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div data-reveal className="opacity-0 translate-y-8 transition-all duration-700 ease-out">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent-dark">
              What We Do
            </p>
            <h2 className="mt-3 max-w-2xl font-display text-3xl font-normal tracking-tight text-ink sm:text-4xl lg:text-5xl">
              Concrete Work Built for Perth Living
            </h2>
          </div>

          <div className="mt-20 grid gap-12 md:grid-cols-3 md:gap-10">
            <article
              data-reveal
              className="group flex flex-col opacity-0 translate-y-8 transition-all duration-700 ease-out"
            >
              <Link
                href="/services#driveways"
                className="group/image relative block overflow-hidden rounded-2xl bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <img
                  src={assetUrl("/assets/work/driveway-exposed-aggregate.jpg")}
                  alt="Exposed aggregate driveway with saw-cut borders at a new Baldivis home"
                  width="1600"
                  height="948"
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover object-center transition duration-700 ease-out group-hover/image:scale-[1.03]"
                />
                <span className="absolute bottom-4 left-4 rounded-full bg-ink/80 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-sm transition group-hover/image:bg-accent group-hover/image:text-ink">
                  View driveway services
                </span>
              </Link>
              <h3 className="mt-6 font-display text-2xl font-normal text-ink">
                <Link href="/services#driveways" className="transition hover:text-accent-dark">
                  Driveways &amp; Crossovers
                </Link>
              </h3>
              <p className="mt-3 flex-1 line-clamp-2 text-[15px] leading-7 text-slate-600">
                Exposed aggregate and standard concrete driveways, poured with clean lines, correct
                falls and a finish built for WA weather.
              </p>
              <a
                href="#quote"
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-ink transition hover:text-accent-dark"
              >
                Request a driveway quote
                <svg className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true">
                  <use href="#icon-arrow" />
                </svg>
              </a>
            </article>

            <article
              data-reveal
              className="group flex flex-col opacity-0 translate-y-8 transition-all duration-700 delay-100 ease-out"
            >
              <Link
                href="/services#aggregate"
                className="relative flex aspect-[4/3] flex-col justify-between overflow-hidden rounded-2xl bg-ink p-6 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <span className="flex gap-0.5 text-accent" role="img" aria-label="5 out of 5 stars">
                  <svg className="h-4 w-4" aria-hidden="true"><use href="#icon-star" /></svg>
                  <svg className="h-4 w-4" aria-hidden="true"><use href="#icon-star" /></svg>
                  <svg className="h-4 w-4" aria-hidden="true"><use href="#icon-star" /></svg>
                  <svg className="h-4 w-4" aria-hidden="true"><use href="#icon-star" /></svg>
                  <svg className="h-4 w-4" aria-hidden="true"><use href="#icon-star" /></svg>
                </span>
                <blockquote className="font-display text-xl leading-7 text-white sm:text-2xl">
                  “Perfectly laid exposed aggregate — couldn&apos;t be happier with the finish.”
                </blockquote>
                <div className="flex items-end justify-between gap-4">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-accent">
                    Kyle Nesbitt · Google review
                  </span>
                  <span className="rounded-full bg-white/10 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-white">
                    View aggregate services
                  </span>
                </div>
              </Link>
              <h3 className="mt-6 font-display text-2xl font-normal text-ink">
                <Link href="/services#aggregate" className="transition hover:text-accent-dark">
                  Exposed &amp; Honed Aggregate
                </Link>
              </h3>
              <p className="mt-3 flex-1 line-clamp-2 text-[15px] leading-7 text-slate-600">
                Stone-rich exposed finishes for driveways and paths, and smooth honed aggregate for
                alfresco living.
              </p>
              <a
                href="#quote"
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-ink transition hover:text-accent-dark"
              >
                Request an aggregate quote
                <svg className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true">
                  <use href="#icon-arrow" />
                </svg>
              </a>
            </article>

            <article
              data-reveal
              className="group flex flex-col opacity-0 translate-y-8 transition-all duration-700 delay-200 ease-out"
            >
              <Link
                href="/services#outdoor"
                className="group/image relative block overflow-hidden rounded-2xl bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <img
                  src={assetUrl("/assets/work/alfresco-limestone-paving.jpg")}
                  alt="Limestone alfresco paving with lounge seating, plants and a stone fireplace wall"
                  width="1544"
                  height="1634"
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover object-center transition duration-700 ease-out group-hover/image:scale-[1.03]"
                />
                <span className="absolute bottom-4 left-4 rounded-full bg-ink/80 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-sm transition group-hover/image:bg-accent group-hover/image:text-ink">
                  View outdoor services
                </span>
              </Link>
              <h3 className="mt-6 font-display text-2xl font-normal text-ink">
                <Link href="/services#outdoor" className="transition hover:text-accent-dark">
                  Alfresco, Patios &amp; Pool Surrounds
                </Link>
              </h3>
              <p className="mt-3 flex-1 line-clamp-2 text-[15px] leading-7 text-slate-600">
                Honed aggregate and limestone for outdoor rooms — comfortable underfoot around pools
                and alfresco areas.
              </p>
              <a
                href="#quote"
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-ink transition hover:text-accent-dark"
              >
                Plan your outdoor area
                <svg className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true">
                  <use href="#icon-arrow" />
                </svg>
              </a>
            </article>
          </div>
        </div>
      </section>

      <section id="reviews" className="scroll-mt-24 bg-mist py-28 sm:py-32 lg:py-40">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div
            data-reveal
            className="grid gap-10 opacity-0 translate-y-8 transition-all duration-700 ease-out lg:grid-cols-[1.2fr_1fr] lg:items-end"
          >
            <div>
              <h2 className="font-display text-3xl font-normal tracking-tight text-ink sm:text-4xl lg:text-5xl">
                Client Reviews &amp; Testimonials
              </h2>
            </div>

            <div className="lg:justify-self-end">
              <div className="inline-flex items-center gap-4 rounded-2xl bg-white px-5 py-4 shadow-sm">
                <span className="font-display text-4xl text-ink">5.0</span>
                <div>
                  <span className="flex gap-0.5 text-accent" role="img" aria-label="5 out of 5 stars">
                    <svg className="h-4 w-4" aria-hidden="true"><use href="#icon-star" /></svg>
                    <svg className="h-4 w-4" aria-hidden="true"><use href="#icon-star" /></svg>
                    <svg className="h-4 w-4" aria-hidden="true"><use href="#icon-star" /></svg>
                    <svg className="h-4 w-4" aria-hidden="true"><use href="#icon-star" /></svg>
                    <svg className="h-4 w-4" aria-hidden="true"><use href="#icon-star" /></svg>
                  </span>
                  <p className="mt-1 text-xs font-medium uppercase tracking-[0.14em] text-slate-500">
                    16 Google reviews
                  </p>
                </div>
              </div>
              <a
                href={GOOGLE_REVIEWS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 flex items-center gap-2 text-sm font-semibold text-ink underline decoration-accent decoration-2 underline-offset-4 transition hover:text-accent-dark"
              >
                See all reviews on Google
                <svg className="h-3.5 w-3.5" aria-hidden="true"><use href="#icon-arrow" /></svg>
              </a>
            </div>
          </div>

          <div
            data-reveal
            className="mt-20 opacity-0 translate-y-8 transition-all duration-700 ease-out"
          >
            <ReviewsSwiper reviews={REVIEWS} />
          </div>

          <p className="mt-8 text-center text-xs text-slate-500">
            Reviews sourced from Google Maps, November 2026.
          </p>
        </div>
      </section>

      <section id="recent-work" className="scroll-mt-24 bg-white py-28 sm:py-32 lg:py-40">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div
            data-reveal
            className="flex flex-col gap-8 opacity-0 translate-y-8 transition-all duration-700 ease-out xl:flex-row xl:items-end xl:justify-between"
          >
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent-dark">
                Our Work
              </p>
              <h2 className="mt-3 font-display text-3xl font-normal tracking-tight text-ink sm:text-4xl lg:text-5xl">
                Recent Projects Across Perth&apos;s South Metro
              </h2>
              <p className="mt-4 max-w-xl text-base leading-7 text-slate-600">
                Driveways, aggregate finishes, alfresco areas and pool surrounds — a look at recent
                projects from Baldivis to Rockingham and beyond.
              </p>
            </div>

            <Link
              href="/portfolio"
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-accent px-5 py-3 text-sm font-semibold text-ink transition hover:bg-accent-light focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              View all projects
              <svg className="h-4 w-4" aria-hidden="true"><use href="#icon-arrow" /></svg>
            </Link>
          </div>

          <div
            data-reveal
            className="mt-14 grid gap-5 opacity-0 translate-y-8 transition-all duration-700 delay-100 ease-out sm:grid-cols-2 lg:grid-cols-3"
          >
            {RECENT_PROJECTS.map((project) => (
              <Link
                key={project.href}
                href={project.href}
                className="group flex flex-col overflow-hidden rounded-2xl border border-ink/10 bg-white shadow-sm transition duration-500 hover:-translate-y-1 hover:shadow-card focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-mist">
                  <img
                    src={assetUrl(project.image)}
                    alt={project.alt}
                    width="1600"
                    height="1200"
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.03]"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-ink/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-sm">
                    {project.category}
                  </span>
                </div>
                <div className="flex flex-1 items-center justify-between gap-4 p-5">
                  <h3 className="font-display text-lg leading-snug text-ink">{project.title}</h3>
                  <span
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-mist text-ink transition group-hover:bg-accent"
                    aria-hidden="true"
                  >
                    <svg className="h-4 w-4"><use href="#icon-arrow" /></svg>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="instagram" className="scroll-mt-24 bg-mist py-28 sm:py-32 lg:py-40">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div
            data-reveal
            className="flex flex-col gap-8 opacity-0 translate-y-8 transition-all duration-700 ease-out xl:flex-row xl:items-end xl:justify-between"
          >
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent-dark">
                Instagram
              </p>
              <h2 className="mt-3 font-display text-3xl font-normal tracking-tight text-ink sm:text-4xl lg:text-5xl">
                Follow the Work
              </h2>
              <p className="mt-4 max-w-xl text-base leading-7 text-slate-600">
                Fresh pours, aggregate finishes and behind-the-scenes work from Baldivis and across the
                south metro. Follow {INSTAGRAM_HANDLE}.
              </p>
            </div>

            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white transition hover:bg-ink/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <svg className="h-4 w-4 text-accent" aria-hidden="true"><use href="#icon-instagram" /></svg>
              Follow on Instagram
            </a>
          </div>

          <div
            data-reveal
            className="mt-14 grid gap-4 opacity-0 translate-y-8 transition-all duration-700 delay-100 ease-out sm:grid-cols-2 lg:grid-cols-3"
          >
            {INSTAGRAM_POSTS.map((post) => (
              <a
                key={post.image}
                href={post.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col overflow-hidden rounded-2xl border border-ink/10 bg-white shadow-sm transition duration-500 hover:-translate-y-1 hover:shadow-card focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-mist">
                  <img
                    src={assetUrl(post.image)}
                    alt={post.alt}
                    width="1080"
                    height="1350"
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.03]"
                  />
                  <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-ink/75 text-white backdrop-blur-sm">
                    <svg className="h-4 w-4" aria-hidden="true"><use href="#icon-instagram" /></svg>
                  </span>
                </div>
                <p className="flex-1 p-5 text-sm leading-6 text-slate-600">{post.caption}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section id="quote" className="section-gradient scroll-mt-24 py-28 text-white sm:py-32 lg:py-40">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="grid gap-16 lg:grid-cols-2 lg:items-start lg:gap-24">
            <div data-reveal className="opacity-0 translate-y-8 transition-all duration-700 ease-out">
              <h2 className="font-display text-3xl font-normal tracking-tight sm:text-4xl lg:text-5xl">
                Request a Free Concrete Quote in Baldivis
              </h2>
              <p className="mt-5 max-w-lg text-base leading-7 text-white/70">
                Tell us about your driveway, alfresco, pool area or shed slab and we&apos;ll get back to
                you with a free, no-obligation quote.
              </p>

              <div className="mt-9 space-y-5">
                <a href={PHONE_HREF} className="group flex items-center gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/5 text-accent ring-1 ring-white/10 transition group-hover:bg-white/10">
                    <svg className="h-5 w-5" aria-hidden="true"><use href="#icon-phone" /></svg>
                  </span>
                  <span>
                    <span className="block text-[11px] uppercase tracking-[0.18em] text-white/40">
                      Call or text
                    </span>
                    <span className="mt-1 block text-lg font-semibold text-white">
                      {PHONE_DISPLAY}
                    </span>
                  </span>
                </a>
                <a href={EMAIL_MAILTO} className="group flex items-center gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/5 text-accent ring-1 ring-white/10 transition group-hover:bg-white/10">
                    <svg className="h-5 w-5" aria-hidden="true"><use href="#icon-mail" /></svg>
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[11px] uppercase tracking-[0.18em] text-white/40">
                      Email
                    </span>
                    <span className="mt-1 block break-words text-sm font-semibold text-white">
                      {EMAIL_DISPLAY}
                    </span>
                  </span>
                </a>
              </div>

              <div className="mt-10 overflow-hidden rounded-2xl">
                <iframe
                  src={MAP_EMBED_URL}
                  title="Google Map showing Complete Concrete WA serving Baldivis and Perth's south metro"
                  className="block h-64 w-full border-0 bg-white/5"
                  loading="eager"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
              <p className="mt-3 text-xs">
                <a
                  href={GOOGLE_REVIEWS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-accent transition hover:text-accent-light"
                >
                  Open in Google Maps
                </a>
              </p>
            </div>

            <div
              data-reveal
              className="rounded-3xl bg-white p-7 text-slate-900 opacity-0 translate-y-8 shadow-2xl shadow-black/20 transition-all duration-700 ease-out sm:p-9"
            >
              <h3 className="font-display text-2xl font-normal text-ink sm:text-3xl">Get a Free Quote</h3>
              <QuoteForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
