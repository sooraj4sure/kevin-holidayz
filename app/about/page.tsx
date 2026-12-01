import Image from "next/image";
import Link from "next/link";
import Reveal from "../../components/Reveal";
import {
  BUSINESS_FULL,
  EMAIL,
  HERO_ALT,
  HERO_PHOTO,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  LOCATION_LABEL,
  PHONE_DISPLAY,
  PHONE_TEL,
  SERVICES,
  WHATSAPP_URL,
  WHY_US,
} from "../data";

/* About — who Kevin Holidayz Tours & Travels is. Verified facts only:
   Kizhakkambalam, Kerala; taxi services, group tours and holiday
   packages across Kerala's backwaters, hill stations, beaches,
   waterfalls and temples. No founder names, no awards, no review
   counts — none are verified. */

export const metadata = {
  title: `About Us | ${BUSINESS_FULL}`,
  description:
    "Kevin Holidayz Tours & Travels, Kizhakkambalam, Kerala — holiday packages, group tours and taxi services across Kerala's backwaters, hill stations, beaches and temples.",
};

export default function AboutPage() {
  return (
    <div className="bg-paper">
      {/* Banner */}
      <section className="relative flex min-h-[52svh] items-end overflow-hidden">
        <Image
          src={HERO_PHOTO}
          alt={HERO_ALT}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-black/10" />
        <div className="relative mx-auto w-full max-w-[1500px] px-[6vw] pb-12 pt-28 lg:px-[4vw]">
          <p className="inline-block rounded-full bg-tang px-3 py-1.5 font-meta text-[11px] font-bold uppercase tracking-[0.2em] text-white">
            {LOCATION_LABEL}
          </p>
          <h1 className="mt-5 max-w-3xl font-display text-[clamp(2.2rem,5.5vw,3.8rem)] font-bold leading-[1.05] text-white">
            About Kevin Holidayz
          </h1>
        </div>
      </section>

      {/* Story */}
      <section className="bg-paper">
        <div className="mx-auto max-w-[900px] px-[6vw] py-16 sm:py-20 lg:px-[4vw]">
          <Reveal>
            <p className="meta-label">Who We Are</p>
            <h2 className="h2 mt-3">A Kerala travel team, based in Kerala</h2>
            <p className="text-large mt-6 font-medium text-heading">
              {BUSINESS_FULL} is based in Kizhakkambalam, Kerala. We plan
              holiday packages, group tours and taxi services across
              Kerala — its backwaters, hill stations, beaches, waterfalls
              and temples.
            </p>
            <p className="mt-5 text-[17px] leading-[1.8] text-bodytext">
              Our trips are planned by a local team that knows these roads,
              these stays and these seasons. Whether it is a night on a
              houseboat in Alleppey, three days in the tea gardens of
              Munnar, or a taxi for a day of sightseeing — we plan it around
              you, and we confirm every price on WhatsApp before you book.
            </p>
            <p className="mt-5 text-[17px] leading-[1.8] text-bodytext">
              Tell us your dates, your group size and what you like, and we
              will build the trip around you.
            </p>
          </Reveal>
        </div>
      </section>

      {/* What we do */}
      <section className="bg-cream">
        <div className="mx-auto max-w-[1500px] px-[6vw] py-16 sm:py-20 lg:px-[4vw]">
          <Reveal>
            <p className="meta-label">What We Do</p>
            <h2 className="h2 mt-3">Everything for your Kerala trip</h2>
          </Reveal>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s, i) => (
              <Reveal key={s.title} delay={i * 60}>
                <div className="h-full rounded-2xl border border-sand bg-white p-6">
                  <h3 className="font-display text-[20px] font-bold leading-snug text-heading">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-[15px] leading-[1.7] text-bodytext">{s.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why us */}
      <section className="bg-pine">
        <div className="mx-auto max-w-[1500px] px-[6vw] py-16 sm:py-20 lg:px-[4vw]">
          <Reveal>
            <p className="meta-label !text-amber">Why Travel With Us</p>
            <h2 className="h2 mt-3 text-white">Kerala is home — travel with people who know it</h2>
          </Reveal>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_US.map((w, i) => (
              <Reveal key={w.title} delay={i * 80}>
                <div className="h-full rounded-2xl border border-white/15 bg-white/5 p-6">
                  <h3 className="font-display text-[20px] font-bold leading-snug text-white">
                    {w.title}
                  </h3>
                  <p className="mt-2 text-[15px] leading-[1.7] text-white/75">{w.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Contact strip */}
      <section className="bg-paper">
        <div className="mx-auto max-w-[1500px] px-[6vw] py-16 sm:py-20 lg:px-[4vw]">
          <Reveal>
            <div className="rounded-2xl bg-pine p-8 sm:p-10">
              <h2 className="font-display text-[clamp(1.6rem,3vw,2.2rem)] font-bold leading-tight text-white">
                Planning a Kerala trip?
              </h2>
              <p className="mt-3 max-w-2xl text-[17px] leading-relaxed text-white/85">
                Message us on WhatsApp with your dates and group size — we
                will confirm the price and the plan.
              </p>
              <div className="mt-6 flex flex-wrap gap-4">
                <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="btn-solid">
                  Chat on WhatsApp →
                </a>
                <a href={`mailto:${EMAIL}`} className="btn-outline-light">
                  Email Us
                </a>
                <Link href="/packages" className="btn-outline-light">
                  View Packages
                </Link>
              </div>
              <p className="mt-6 text-[15px] leading-relaxed text-white/70">
                Call / WhatsApp:{" "}
                <a href={PHONE_TEL} className="font-semibold text-amber">
                  {PHONE_DISPLAY}
                </a>{" "}
                · Email:{" "}
                <a href={`mailto:${EMAIL}`} className="font-semibold text-amber">
                  {EMAIL}
                </a>{" "}
                · Instagram:{" "}
                <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" className="font-semibold text-amber">
                  {INSTAGRAM_HANDLE}
                </a>{" "}
                · {LOCATION_LABEL}
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
