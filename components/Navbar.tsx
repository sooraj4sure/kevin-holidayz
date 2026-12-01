"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { WHATSAPP_URL, PHONE_DISPLAY } from "../app/data";

/* Kevin Holidayz header — STICKY deep-emerald bar. Text logo only, two
   lines: "KEVIN" / "HOLIDAYZ TOURS & TRAVELS". Nav — Packages,
   Destinations, Why Us, About, Contact — then a gold "WhatsApp Us"
   button. Hamburger on mobile, full deep-emerald overlay menu. */

const LINKS = [
  { href: "/packages", label: "Packages" },
  { href: "/#destinations", label: "Destinations" },
  { href: "/#why", label: "Why Us" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-pinedark bg-pine">
      <div className="relative mx-auto flex max-w-[1500px] items-center justify-between px-[6vw] py-3 lg:px-[4vw]">
        {/* Text logo — two lines, on the LEFT on mobile and desktop */}
        <Link
          href="/"
          className="z-50 mr-auto shrink-0 leading-none"
          onClick={() => setOpen(false)}
          aria-label="Kevin Holidayz Tours & Travels — home"
        >
          <span className="block font-display text-[22px] font-bold tracking-wide text-white md:text-[24px]">
            KEVIN
          </span>
          <span className="mt-1 block font-meta text-[10px] font-bold tracking-[0.32em] text-amber md:text-[11px]">
            HOLIDAYZ TOURS &amp; TRAVELS
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`font-body text-[17px] font-medium text-white transition hover:opacity-70 ${
                pathname === l.href ? "nav-active" : ""
              }`}
            >
              {l.label}
            </Link>
          ))}

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noreferrer"
            className="btn-solid ml-2 !px-5 !py-3 !text-[14px]"
          >
            WhatsApp Us
          </a>
        </nav>

        {/* Double-line hamburger on the RIGHT on mobile */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className="relative z-50 ml-auto flex h-10 w-10 shrink-0 flex-col items-center justify-center gap-[7px] text-white md:hidden"
        >
          <span
            className={`block h-[2px] w-6 bg-current transition-transform ${
              open ? "translate-y-[4.5px] rotate-45" : ""
            }`}
          />
          <span
            className={`block h-[2px] w-6 bg-current transition-transform ${
              open ? "-translate-y-[4.5px] -rotate-45" : ""
            }`}
          />
        </button>
      </div>

      {/* Full-screen mobile menu overlay */}
      {open && (
        <div className="fixed inset-0 top-0 z-40 flex flex-col bg-pine px-[6vw] pb-10 pt-24 md:hidden">
          <nav className="flex flex-col gap-2">
            {[...LINKS, { href: "/", label: "Home" }].map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className={`border-b border-white/20 py-4 font-display text-3xl font-bold text-white ${
                  pathname === l.href ? "nav-active" : ""
                }`}
              >
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="mt-auto flex flex-col gap-4 pt-10">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="btn-solid text-center"
            >
              WhatsApp Us
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="text-center font-meta text-xs text-white/80"
            >
              WhatsApp — {PHONE_DISPLAY}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
