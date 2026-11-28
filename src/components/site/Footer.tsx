import Link from "next/link";
import {
  ADDRESS,
  assetUrl,
  EMAIL_DISPLAY,
  EMAIL_MAILTO,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  NAV_LINKS,
  PHONE_DISPLAY,
  PHONE_HREF,
  SERVICE_AREA,
} from "@/lib/site";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer-gradient bg-night text-white/60">
      <div className="mx-auto max-w-7xl px-5 pt-16 pb-32 md:py-16 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.3fr]">
          <div>
            <Link href="/" className="inline-flex" aria-label="Complete Concrete WA home">
              <img
                src={assetUrl("/assets/logo.svg")}
                alt="Complete Concrete WA"
                width="384"
                height="100"
                className="h-16 w-auto"
              />
            </Link>
            <p className="mt-4 text-[10px] uppercase tracking-[0.28em] text-white/40">
              Baldivis, Western Australia
            </p>
            <p className="mt-5 max-w-xs text-sm leading-6">
              Exposed and honed aggregate driveways, alfresco areas, pool surrounds, paths and slabs —
              poured and finished by an owner-led team across Perth&apos;s south metro.
            </p>
            <div className="mt-5 flex items-center gap-2">
              <span className="flex gap-0.5 text-accent" role="img" aria-label="5 out of 5 stars">
                <svg className="h-4 w-4" aria-hidden="true"><use href="#icon-star" /></svg>
                <svg className="h-4 w-4" aria-hidden="true"><use href="#icon-star" /></svg>
                <svg className="h-4 w-4" aria-hidden="true"><use href="#icon-star" /></svg>
                <svg className="h-4 w-4" aria-hidden="true"><use href="#icon-star" /></svg>
                <svg className="h-4 w-4" aria-hidden="true"><use href="#icon-star" /></svg>
              </span>
              <span className="text-xs font-medium text-white/50">5.0 on Google · 16 reviews</span>
            </div>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-white/50">Explore</h2>
            <ul className="mt-4 space-y-3 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="transition hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-white/50">Services</h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <Link href="/services#driveways" className="transition hover:text-white">
                  Driveways &amp; crossovers
                </Link>
              </li>
              <li>
                <Link href="/services#aggregate" className="transition hover:text-white">
                  Exposed &amp; honed aggregate
                </Link>
              </li>
              <li>
                <Link href="/services#outdoor" className="transition hover:text-white">
                  Alfresco, patios &amp; pools
                </Link>
              </li>
              <li>
                <Link href="/services#paths" className="transition hover:text-white">
                  Paths, walkways &amp; shed slabs
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-white/50">Contact</h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a href={PHONE_HREF} className="flex items-center gap-3 transition hover:text-white">
                  <svg className="h-4 w-4 shrink-0 text-accent" aria-hidden="true"><use href="#icon-phone" /></svg>
                  {PHONE_DISPLAY}
                </a>
              </li>
              <li>
                <a href={EMAIL_MAILTO} className="flex items-start gap-3 transition hover:text-white">
                  <svg className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true"><use href="#icon-mail" /></svg>
                  <span className="break-all">{EMAIL_DISPLAY}</span>
                </a>
              </li>
              <li>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 transition hover:text-white"
                >
                  <svg className="h-4 w-4 shrink-0 text-accent" aria-hidden="true"><use href="#icon-instagram" /></svg>
                  {INSTAGRAM_HANDLE}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <svg className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true"><use href="#icon-pin" /></svg>
                {ADDRESS}
              </li>
              <li className="flex items-center gap-3">
                <svg className="h-4 w-4 shrink-0 text-accent" aria-hidden="true"><use href="#icon-check" /></svg>
                {SERVICE_AREA}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Complete Concrete WA. All rights reserved.</p>
          <p>Serving Baldivis, Rockingham, Kwinana, Wellard and Perth&apos;s south metro.</p>
        </div>
      </div>
    </footer>
  );
}
