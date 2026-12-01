import Image from "next/image";
import Link from "next/link";
import Reveal from "../components/Reveal";
import TripPlannerChat from "../components/TripPlannerChat";
import {
  BEST_TIME,
  DESTINATIONS,
  FAQS,
  GALLERY,
  HERO_ALT,
  HERO_HEADING,
  HERO_PHOTO,
  HERO_SUBLINE,
  HERO_TAG,
  HERO_TAGLINE,
  PACKAGES,
  SERVICES,
  TAXI_SERVICES,
  TRUST_ITEMS,
  WHATSAPP_ENQUIRY_URL,
  WHATSAPP_URL,
  WHY_US,
  packageWhatsAppUrl,
} from "./data";

const FLAGSHIP = PACKAGES.find((p) => p.slug === "kerala-classic-4n-5d")!;

export default function HomePage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative flex min-h-[88svh] items-end overflow-hidden">
        <Image
          src={HERO_PHOTO}
          alt={HERO_ALT}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/35 to-black/10" />
        <div className="relative mx-auto w-full max-w-[1500px] px-[6vw] pb-16 pt-32 lg:px-[4vw]">
          <p className="anim-fade-up inline-block rounded-full bg-tang px-4 py-1.5 font-meta text-[11px] font-bold uppercase tracking-[0.2em] text-white">
            {HERO_TAG}
          </p>
          <p className="anim-fade-up mt-5 font-display text-[clamp(1.4rem,3vw,2rem)] font-medium italic text-amber">
            {HERO_TAGLINE}
          </p>
          <h1 className="anim-fade-up-delay mt-2 max-w-3xl font-display text-[clamp(2.4rem,6vw,4.4rem)] font-bold leading-[1.05] text-white">
            {HERO_HEADING}
          </h1>
          <p className="anim-fade-up-delay mt-5 max-w-xl text-[17px] leading-relaxed text-white/90">
            {HERO_SUBLINE}
          </p>
          <div className="anim-fade-up-delay mt-8 flex flex-wrap gap-4">
            <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="btn-solid">
              Plan Your Trip on WhatsApp
            </a>
            <Link href="/packages" className="btn-outline-light">
              View Packages
            </Link>
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section className="bg-pine">
        <div className="mx-auto grid max-w-[1500px] grid-cols-1 gap-px px-[6vw] py-10 sm:grid-cols-3 lg:px-[4vw]">
          {TRUST_ITEMS.map((t) => (
            <div key={t.title} className="px-2 py-3 text-center sm:py-0">
              <p className="font-display text-[22px] font-bold text-white">{t.title}</p>
              <p className="mt-1 text-[14px] text-white/70">{t.sub}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Flagship package */}
      <section className="bg-paper">
        <div className="mx-auto max-w-[1500px] px-[6vw] py-16 sm:py-20 lg:px-[4vw]">
          <Reveal>
            <p className="meta-label">Our Most Booked Trip</p>
            <h2 className="h2 mt-3 max-w-2xl">Kerala Classic 4N / 5D — ₹15,500 per person</h2>
          </Reveal>
          <Reveal delay={120}>
            <div className="mt-10 grid gap-8 overflow-hidden rounded-2xl bg-cream shadow-sm lg:grid-cols-2">
              <div className="relative min-h-[300px] lg:min-h-full">
                <Image
                  src={FLAGSHIP.src}
                  alt={FLAGSHIP.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="p-8 sm:p-10">
                <p className="text-large font-medium text-heading">{FLAGSHIP.detail}</p>
                <ul className="mt-6 space-y-2.5">
                  {FLAGSHIP.includes.map((inc) => (
                    <li key={inc} className="flex items-start gap-3 text-[16px] leading-[1.7] text-heading">
                      <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-leaf text-white">
                        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M20 6 9 17l-5-5" />
                        </svg>
                      </span>
                      {inc}
                    </li>
                  ))}
                </ul>
                <p className="mt-6 text-[14px] leading-relaxed text-muted">
                  {FLAGSHIP.priceNote} · Prices confirmed on WhatsApp before booking.
                </p>
                <div className="mt-7 flex flex-wrap gap-4">
                  <Link href={`/packages/${FLAGSHIP.slug}`} className="btn-green">
                    See Full Itinerary →
                  </Link>
                  <a href={packageWhatsAppUrl(FLAGSHIP)} target="_blank" rel="noreferrer" className="btn-solid">
                    Book on WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Trip Planner */}
      <section className="bg-cream">
        <div className="mx-auto max-w-[1500px] px-[6vw] py-16 sm:py-20 lg:px-[4vw]">
          <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.1fr]">
            <Reveal className="min-w-0">
              <div>
                <p className="meta-label">Trip Planner</p>
                <h2 className="h2 mt-3">Not sure where to start? Just tell the planner.</h2>
                <p className="text-large mt-4 max-w-lg">
                  Type your trip in plain words — where, how many days, your budget,
                  who is travelling — and the planner builds a plan from our own
                  packages. No sign-up, no waiting.
                </p>
                <p className="mt-4 text-[15px] leading-relaxed text-muted">
                  Try: “4 days in Kerala under ₹16,000 with family” or “houseboat
                  stay in Alleppey”. The plan it suggests comes with a WhatsApp
                  button to book it.
                </p>
                <p className="mt-4 text-[15px] leading-relaxed text-muted">
                  You can also open the planner any time from the “Plan my trip”
                  button at the bottom-left of every page.
                </p>
              </div>
            </Reveal>
            <Reveal delay={120} className="min-w-0">
              <div className="h-[560px] min-w-0">
                <TripPlannerChat idPrefix="home-planner" />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Packages */}
      <section className="bg-paper">
        <div className="mx-auto max-w-[1500px] px-[6vw] py-16 sm:py-20 lg:px-[4vw]">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="meta-label">Our Packages</p>
                <h2 className="h2 mt-3">Trips for every kind of traveller</h2>
              </div>
              <Link href="/packages" className="link-arrow">
                View all packages →
              </Link>
            </div>
          </Reveal>
          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {PACKAGES.slice(0, 6).map((pkg, i) => (
              <Reveal key={pkg.slug} delay={i * 80}>
                <Link
                  href={`/packages/${pkg.slug}`}
                  className="tour-card block overflow-hidden rounded-2xl bg-white shadow-sm"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image src={pkg.src} alt={pkg.alt} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover" />
                    <span className="absolute left-4 top-4 rounded-full bg-tang px-3 py-1 font-meta text-[11px] font-bold uppercase tracking-[0.16em] text-white">
                      {pkg.tag}
                    </span>
                  </div>
                  <div className="p-6">
                    <p className="font-meta text-[12px] font-bold uppercase tracking-[0.16em] text-leaf">
                      {pkg.destination} · {pkg.durationLabel}
                    </p>
                    <h3 className="mt-2 font-display text-[22px] font-bold leading-snug text-heading">
                      {pkg.title}
                    </h3>
                    <p className="mt-2 text-[15px] leading-[1.7] text-bodytext">{pkg.short}</p>
                    <p className="mt-4 font-display text-[20px] font-bold text-tang">
                      {pkg.priceLabel}
                    </p>
                    <p className="mt-1 text-[13px] text-muted">{pkg.priceNote}</p>
                    <p className="link-arrow mt-4">View package →</p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Destinations */}
      <section id="destinations" className="scroll-mt-24 bg-cream">
        <div className="mx-auto max-w-[1500px] px-[6vw] py-16 sm:py-20 lg:px-[4vw]">
          <Reveal>
            <p className="meta-label">Where We Take You</p>
            <h2 className="h2 mt-3">Kerala, place by place</h2>
          </Reveal>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {DESTINATIONS.map((d, i) => (
              <Reveal key={d.name} delay={i * 80}>
                <Link
                  href={`/packages/${d.packageSlug}`}
                  className="tour-card group block overflow-hidden rounded-2xl bg-white shadow-sm"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image src={d.src} alt={d.alt} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <p className="absolute bottom-4 left-5 font-display text-[26px] font-bold text-white">
                      {d.name}
                    </p>
                  </div>
                  <p className="p-5 text-[15px] leading-[1.7] text-bodytext">{d.text}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-paper">
        <div className="mx-auto max-w-[1500px] px-[6vw] py-16 sm:py-20 lg:px-[4vw]">
          <Reveal>
            <p className="meta-label">What We Do</p>
            <h2 className="h2 mt-3">Everything for your Kerala trip</h2>
          </Reveal>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s, i) => (
              <Reveal key={s.title} delay={i * 60}>
                <div className="h-full rounded-2xl border border-sand bg-cream/60 p-6">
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

      {/* Taxi services */}
      <section className="bg-cream">
        <div className="mx-auto max-w-[1500px] px-[6vw] py-16 sm:py-20 lg:px-[4vw]">
          <Reveal>
            <p className="meta-label">Taxi Services</p>
            <h2 className="h2 mt-3">Need just a car with a driver?</h2>
            <p className="text-large mt-4 max-w-2xl">
              Clean, comfortable vehicles with experienced drivers — for
              airport transfers, a day of sightseeing, or a trip across
              Kerala. Message us on WhatsApp with your route and date.
            </p>
          </Reveal>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {TAXI_SERVICES.map((s, i) => (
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
          <Reveal delay={120}>
            <div className="mt-8">
              <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="btn-solid">
                Book a Taxi on WhatsApp →
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Why us */}
      <section id="why" className="scroll-mt-24 bg-pine">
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

      {/* Best time */}
      <section className="bg-paper">
        <div className="mx-auto max-w-[1500px] px-[6vw] py-16 sm:py-20 lg:px-[4vw]">
          <Reveal>
            <p className="meta-label">Best Time to Visit Kerala</p>
            <h2 className="h2 mt-3">Every season has its own Kerala</h2>
          </Reveal>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {BEST_TIME.map((b, i) => (
              <Reveal key={b.season} delay={i * 80}>
                <div className="h-full rounded-2xl border-t-4 border-tang bg-cream p-6">
                  <p className="font-meta text-[12px] font-bold uppercase tracking-[0.2em] text-tang">
                    {b.season}
                  </p>
                  <h3 className="mt-2 font-display text-[20px] font-bold text-heading">{b.title}</h3>
                  <p className="mt-2 text-[15px] leading-[1.7] text-bodytext">{b.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="bg-cream">
        <div className="mx-auto max-w-[1500px] px-[6vw] py-16 sm:py-20 lg:px-[4vw]">
          <Reveal>
            <p className="meta-label">Gallery</p>
            <h2 className="h2 mt-3">God&apos;s Own Country</h2>
          </Reveal>
          <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-3">
            {GALLERY.map((g, i) => (
              <Reveal key={g.src + i} delay={i * 60}>
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                  <Image src={g.src} alt={g.alt} fill sizes="(max-width: 1024px) 50vw, 33vw" className="object-cover" />
                </div>
              </Reveal>
            ))}
          </div>
          <p className="mt-6 text-[13px] text-muted">
            Photos are stand-ins and will be replaced with Kevin Holidayz&apos;s own photos.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-paper">
        <div className="mx-auto max-w-[900px] px-[6vw] py-16 sm:py-20 lg:px-[4vw]">
          <Reveal>
            <p className="meta-label">Questions</p>
            <h2 className="h2 mt-3">Before you book</h2>
          </Reveal>
          <div className="mt-10 space-y-4">
            {FAQS.map((f) => (
              <details key={f.q} className="group rounded-2xl border border-sand bg-cream/60 px-6 py-4">
                <summary className="cursor-pointer list-none font-display text-[19px] font-bold leading-snug text-heading">
                  {f.q}
                  <span className="float-right font-body text-[22px] font-bold text-tang transition group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-[16px] leading-[1.8] text-bodytext">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Enquiry strip */}
      <section className="bg-tang">
        <div className="mx-auto flex max-w-[1500px] flex-col items-start justify-between gap-6 px-[6vw] py-14 sm:py-16 lg:flex-row lg:items-center lg:px-[4vw]">
          <div>
            <h2 className="font-display text-[clamp(1.8rem,3.4vw,2.6rem)] font-bold leading-tight text-white">
              Planning a Kerala trip?
            </h2>
            <p className="mt-2 max-w-xl text-[17px] leading-relaxed text-white/90">
              Message us on WhatsApp with your dates and group size — we will
              confirm the price and the plan.
            </p>
          </div>
          <a href={WHATSAPP_ENQUIRY_URL} target="_blank" rel="noreferrer" className="btn-white shrink-0">
            Chat on WhatsApp →
          </a>
        </div>
      </section>
    </div>
  );
}
