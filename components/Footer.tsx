import Link from "next/link";
import {
  TAGLINE,
  LOCATION_LABEL,
  PHONE_DISPLAY,
  PHONE_TEL,
  WHATSAPP_URL,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  EMAIL,
} from "../app/data";

/* Footer — deep-emerald background. Left: text logo + tagline.
   Middle: "Where we are" — Kizhakkambalam, Kerala. Right: "Contact" —
   call/WhatsApp, WhatsApp chat, email, Instagram. Bottom bar: copyright
   + visible "Demo v1" marker so the deployed version can be verified. */

export default function Footer() {
  return (
    <footer className="bg-pine">
      {/* Extra bottom padding so the "Demo v1" marker clears the fixed
          WhatsApp + planner buttons when the page is scrolled to the
          very bottom. */}
      <div className="mx-auto max-w-[1500px] px-[6vw] pb-28 pt-14 lg:px-[4vw]">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
          {/* Left — text logo + tagline */}
          <div className="md:col-span-5">
            <Link href="/" aria-label="Kevin Holidayz Tours & Travels — home" className="inline-block leading-none">
              <span className="block font-display text-[26px] font-bold tracking-wide text-white">
                KEVIN
              </span>
              <span className="mt-1 block font-meta text-[11px] font-bold tracking-[0.32em] text-amber">
                HOLIDAYZ TOURS &amp; TRAVELS
              </span>
            </Link>
            <p className="mt-5 max-w-sm text-[16px] leading-[1.7] text-white/80">
              {TAGLINE} — Kerala holidays planned from Kizhakkambalam.
            </p>
          </div>

          {/* Middle — Where we are */}
          <div className="md:col-span-4">
            <p className="font-display text-[20px] font-bold text-white">Where We Are</p>
            <p className="mt-3 max-w-sm text-[16px] leading-[1.7] text-white/80">
              {LOCATION_LABEL}
            </p>
            <p className="mt-3 max-w-sm text-[15px] leading-[1.7] text-white/60">
              God&apos;s Own Country — backwaters, hill stations, beaches,
              waterfalls and temples.
            </p>
          </div>

          {/* Right — Contact */}
          <div className="md:col-span-3">
            <p className="font-display text-[20px] font-bold text-white">Contact</p>
            <p className="mt-3 text-[16px] leading-[1.7] text-white/80">
              <a href={PHONE_TEL} className="transition hover:opacity-70">
                Call / WhatsApp: {PHONE_DISPLAY}
              </a>
            </p>
            <p className="mt-1 text-[16px] leading-[1.7] text-white/80">
              <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="transition hover:opacity-70">
                Chat on WhatsApp
              </a>
            </p>
            <p className="mt-1 text-[16px] leading-[1.7] text-white/80">
              <a href={`mailto:${EMAIL}`} className="transition hover:opacity-70">
                Email: {EMAIL}
              </a>
            </p>
            <p className="mt-1 text-[16px] leading-[1.7] text-white/80">
              <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" className="transition hover:opacity-70">
                Instagram: {INSTAGRAM_HANDLE}
              </a>
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-white/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-meta text-[11px] uppercase tracking-[0.2em] text-white/60">
            © Kevin Holidayz Tours &amp; Travels, {LOCATION_LABEL}
          </p>
          <p className="font-meta text-[11px] uppercase tracking-[0.2em] text-white/60">
            Demo v1 — sample preview by Evenlyn Studio
          </p>
        </div>
        <p className="mt-4 text-[13px] leading-relaxed text-white/50">
          Photos are stand-ins and will be replaced with the client&apos;s own.
        </p>
      </div>
    </footer>
  );
}
