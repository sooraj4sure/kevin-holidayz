import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Reveal from "../../../components/Reveal";
import { PACKAGES, WHATSAPP_URL, packageWhatsAppUrl } from "../../data";

/* One detail page per package — the core of the demo. Day-wise SAMPLE
   itinerary (labelled — the real day-by-day plan is not published),
   the published price (Kerala Classic ₹15,500) or a SAMPLE price
   (labelled as such), inclusions / exclusions, highlights, group size
   and best season, how booking works, and a BOOKING button that opens
   WhatsApp with the package details prefilled. */

export function generateStaticParams() {
  return PACKAGES.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const pkg = PACKAGES.find((p) => p.slug === slug);
  return {
    title: pkg
      ? `${pkg.title} — ${pkg.priceLabel} | Kevin Holidayz Tours & Travels`
      : "Kevin Holidayz Tours & Travels",
    description: pkg ? pkg.short : undefined,
  };
}

const HOW_IT_WORKS = [
  {
    title: "Message us on WhatsApp",
    text: "Tap the booking button — your message already has the package, duration and price filled in. Add your dates and group size.",
  },
  {
    title: "We confirm the price",
    text: "We confirm the final price and the plan for your dates on WhatsApp — no hidden charges.",
  },
  {
    title: "You just travel",
    text: "Pack your bags and show up. We stay one message away, before and during the trip.",
  },
];

export default async function PackagePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const pkg = PACKAGES.find((p) => p.slug === slug);
  if (!pkg) notFound();
  const others = PACKAGES.filter((p) => p.slug !== pkg.slug).slice(0, 3);

  return (
    <div>
      {/* Banner */}
      <section className="relative flex min-h-[52svh] items-end overflow-hidden">
        <Image
          src={pkg.src}
          alt={pkg.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-black/10" />
        <div className="relative mx-auto w-full max-w-[1500px] px-[6vw] pb-12 pt-28 lg:px-[4vw]">
          <p className="inline-block rounded-full bg-tang px-3 py-1.5 font-meta text-[11px] font-bold uppercase tracking-[0.2em] text-white">
            {pkg.destination} · {pkg.durationLabel}
          </p>
          <h1 className="mt-5 max-w-3xl font-display text-[clamp(2.2rem,5.5vw,3.8rem)] font-bold leading-[1.05] text-white">
            {pkg.title}
          </h1>
        </div>
      </section>

      {/* Detail */}
      <section className="bg-paper">
        <div className="mx-auto max-w-[1500px] px-[6vw] py-16 sm:py-20 lg:px-[4vw]">
          <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr]">
            <Reveal>
              <div>
                <p className="text-large font-medium text-heading">{pkg.detail}</p>

                {/* Itinerary — SAMPLE */}
                <h2 className="mt-12 font-display text-[28px] font-bold text-heading">
                  Day-wise Itinerary
                </h2>
                <p className="mt-2 rounded-xl border border-amber/50 bg-amber/10 px-4 py-3 text-[14px] leading-relaxed text-heading">
                  <span className="font-bold">Sample itinerary.</span> The final
                  day-by-day plan is shared on WhatsApp when you book — this is
                  how a typical trip like this runs.
                </p>
                <ol className="mt-6 space-y-5">
                  {pkg.itinerary.map((d) => (
                    <li key={d.day} className="flex gap-4">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-pine text-[12px] font-bold text-white">
                        {d.day.replace("Day ", "D")}
                      </span>
                      <div>
                        <p className="font-display text-[19px] font-bold leading-snug text-heading">
                          {d.day} — {d.title}
                        </p>
                        <p className="mt-1 text-[16px] leading-[1.7] text-bodytext">{d.text}</p>
                      </div>
                    </li>
                  ))}
                </ol>

                {/* Highlights */}
                <h2 className="mt-12 font-display text-[28px] font-bold text-heading">
                  Highlights
                </h2>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {pkg.highlights.map((h) => (
                    <li
                      key={h}
                      className="rounded-full border border-leaf/40 bg-cream px-4 py-2 text-[14px] font-medium text-leaf"
                    >
                      {h}
                    </li>
                  ))}
                </ul>

                {/* Includes / excludes */}
                <div className="mt-12 grid gap-8 sm:grid-cols-2">
                  <div>
                    <h2 className="font-display text-[24px] font-bold text-heading">
                      What&apos;s Included
                    </h2>
                    <ul className="mt-4 space-y-3">
                      {pkg.includes.map((a) => (
                        <li key={a} className="flex items-start gap-3 text-[16px] leading-[1.7] text-heading">
                          <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-leaf text-white">
                            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M20 6 9 17l-5-5" />
                            </svg>
                          </span>
                          {a}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h2 className="font-display text-[24px] font-bold text-heading">
                      Not Included
                    </h2>
                    <ul className="mt-4 space-y-3">
                      {pkg.excludes.map((a) => (
                        <li key={a} className="flex items-start gap-3 text-[16px] leading-[1.7] text-bodytext">
                          <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sand text-heading">
                            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden="true">
                              <path d="M18 6 6 18M6 6l12 12" />
                            </svg>
                          </span>
                          {a}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* How it works */}
                <h2 className="mt-12 font-display text-[28px] font-bold text-heading">
                  How Booking Works
                </h2>
                <div className="mt-5 grid gap-6 sm:grid-cols-3">
                  {HOW_IT_WORKS.map((s, i) => (
                    <div key={s.title} className="rounded-2xl border-t-4 border-tang bg-cream p-5">
                      <p className="font-display text-[15px] font-bold text-tang">STEP {i + 1}</p>
                      <p className="mt-2 font-display text-[19px] font-bold leading-snug text-heading">
                        {s.title}
                      </p>
                      <p className="mt-2 text-[14px] leading-[1.7] text-bodytext">{s.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            {/* Booking card */}
            <Reveal delay={120}>
              <aside className="h-fit rounded-2xl bg-pine p-7 lg:sticky lg:top-24">
                <p className="font-meta text-[11px] font-bold uppercase tracking-[0.2em] text-amber">
                  {pkg.tag}
                </p>
                <p className="mt-3 font-display text-[34px] font-bold leading-tight text-white">
                  {pkg.priceLabel}
                </p>
                <p className="mt-1 text-[14px] text-white/75">{pkg.priceNote}</p>
                <div className="mt-5 space-y-2 border-t border-white/15 pt-5 text-[15px] text-white/85">
                  <p>
                    <span className="font-semibold text-white">Duration:</span>{" "}
                    {pkg.durationLabel}
                  </p>
                  <p>
                    <span className="font-semibold text-white">Destination:</span>{" "}
                    {pkg.destination}
                  </p>
                  <p>
                    <span className="font-semibold text-white">Group size:</span>{" "}
                    {pkg.groupSize}
                  </p>
                  <p>
                    <span className="font-semibold text-white">Best season:</span>{" "}
                    {pkg.bestSeason}
                  </p>
                </div>
                <a
                  href={packageWhatsAppUrl(pkg)}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-solid mt-6 w-full text-center"
                >
                  Book on WhatsApp →
                </a>
                <p className="mt-4 text-center text-[13px] leading-relaxed text-white/70">
                  Your WhatsApp message already has the package name, duration
                  and price filled in — just add your dates and group size.
                </p>
                <p className="mt-4 border-t border-white/15 pt-4 text-[13px] leading-relaxed text-white/70">
                  Prices confirmed on WhatsApp before booking. The itinerary
                  above is a sample — the final plan is shared on WhatsApp.
                </p>
                <p className="mt-4 text-[14px] text-white/85">
                  Questions?{" "}
                  <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="font-semibold text-amber underline underline-offset-4">
                    Chat with us
                  </a>
                </p>
              </aside>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Other packages */}
      <section className="bg-cream">
        <div className="mx-auto max-w-[1500px] px-[6vw] py-16 sm:py-20 lg:px-[4vw]">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="h2">You may also like</h2>
            <Link href="/packages" className="link-arrow">
              View all packages →
            </Link>
          </div>
          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((o) => (
              <Link
                key={o.slug}
                href={`/packages/${o.slug}`}
                className="tour-card block overflow-hidden rounded-2xl bg-white shadow-sm"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image src={o.src} alt={o.alt} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover" />
                </div>
                <div className="p-6">
                  <p className="font-meta text-[12px] font-bold uppercase tracking-[0.16em] text-leaf">
                    {o.destination} · {o.durationLabel}
                  </p>
                  <h3 className="mt-2 font-display text-[22px] font-bold leading-snug text-heading">
                    {o.title}
                  </h3>
                  <p className="mt-3 font-display text-[20px] font-bold text-tang">{o.priceLabel}</p>
                  <p className="link-arrow mt-3">View package →</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
