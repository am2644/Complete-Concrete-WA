"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { assetUrl, NAV_LINKS, PHONE_DISPLAY, PHONE_HREF } from "@/lib/site";

export default function Header() {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      buttonRef.current?.focus();
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header id="top" className="sticky top-0 z-50 border-b border-white/10 bg-ink/90 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="flex h-20 items-center justify-between gap-6">
          <Link href="/" className="flex items-center" aria-label="Complete Concrete WA home">
            <img
              src={assetUrl("/assets/logo.svg")}
              alt="Complete Concrete WA"
              width="384"
              height="100"
              className="h-10 w-auto sm:h-14"
            />
          </Link>

          <nav className="hidden items-center gap-6 lg:flex" aria-label="Main">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-white/75 transition hover:text-white"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={PHONE_HREF}
              className="hidden items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10 xl:inline-flex"
            >
              <svg className="h-4 w-4 text-accent" aria-hidden="true">
                <use href="#icon-phone" />
              </svg>
              {PHONE_DISPLAY}
            </a>
            <Link
              href="/contact#contact-form"
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-accent px-4 py-3 text-[13px] font-semibold text-ink transition hover:bg-accent-light focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:px-5 sm:text-sm"
            >
              Get a Quote
            </Link>
            <button
              ref={buttonRef}
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white transition hover:bg-white/10 lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((current) => !current)}
            >
              <svg className={open ? "hidden" : "h-5 w-5"} aria-hidden="true">
                <use href="#icon-menu" />
              </svg>
              <svg className={open ? "h-5 w-5" : "hidden"} aria-hidden="true">
                <use href="#icon-close" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      <div
        id="mobile-menu"
        className={`mobile-menu lg:hidden ${open ? "is-open" : ""}`}
        aria-hidden={!open}
        inert={!open}
      >
        <div>
          <div className="border-t border-white/10 bg-ink px-5 pb-6 pt-3">
            <nav className="flex flex-col gap-1" aria-label="Mobile">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={close}
                  className="rounded-lg px-3 py-3 text-base font-medium text-white/80 transition hover:bg-white/5 hover:text-white"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}
