"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { PACKAGES, type Package } from "../data";

/* Packages index — filterable by trip style, duration and budget.
   Filters run entirely client-side. The Kerala Classic ₹15,500 is the
   one published price; every other price is a sample, labelled as such,
   and the final price is confirmed on WhatsApp before booking. */

const STYLES = ["All", "Hills", "Backwaters", "Beach", "Heritage", "Waterfalls"];
const DURATIONS = [
  { label: "All trips", value: "all" },
  { label: "Short (1–2 days)", value: "short" },
  { label: "Longer (3+ days)", value: "long" },
];
const BUDGETS = [
  { label: "Any budget", value: "all" },
  { label: "Under ₹8,000", value: "under8k" },
  { label: "₹8,000 – ₹10,000", value: "8to10k" },
  { label: "Above ₹10,000", value: "above10k" },
];

function budgetMatch(pkg: Package, value: string): boolean {
  if (value === "all") return true;
  if (pkg.pricePerPerson === null) return false;
  if (value === "under8k") return pkg.pricePerPerson < 8000;
  if (value === "8to10k")
    return pkg.pricePerPerson >= 8000 && pkg.pricePerPerson <= 10000;
  if (value === "above10k") return pkg.pricePerPerson > 10000;
  return true;
}

function durationMatch(pkg: Package, value: string): boolean {
  if (value === "all") return true;
  if (value === "short") return pkg.days !== null && pkg.days <= 2;
  if (value === "long") return pkg.days !== null && pkg.days >= 3;
  return true;
}

const chipCls = (active: boolean) =>
  `shrink-0 rounded-full border px-4 py-2 text-[14px] font-medium transition ${
    active
      ? "border-pine bg-pine text-white"
      : "border-leaf/40 bg-white text-leaf hover:bg-leaf hover:text-white"
  }`;

export default function PackagesPage() {
  const [style, setStyle] = useState("All");
  const [dur, setDur] = useState("all");
  const [budget, setBudget] = useState("all");

  const filtered = useMemo(
    () =>
      PACKAGES.filter(
        (p) =>
          (style === "All" || p.style === style) &&
          durationMatch(p, dur) &&
          budgetMatch(p, budget)
      ),
    [style, dur, budget]
  );

  return (
    <div className="bg-paper">
      <div className="mx-auto max-w-[1500px] px-[6vw] pb-24 pt-28 sm:pt-32 lg:px-[4vw]">
        <p className="meta-label">All Packages</p>
        <h1 className="h-display mt-4">Trips for every kind of traveller</h1>
        <p className="text-large mt-4 max-w-2xl">
          Kerala holidays — hills, backwaters, beaches and waterfalls. Tap
          any package to see its day-wise itinerary, price and what is
          included — then book it on WhatsApp.
        </p>

        {/* Filters */}
        <div className="mt-10 space-y-3">
          <div className="flex gap-2 overflow-x-auto pb-1">
            {STYLES.map((s) => (
              <button key={s} type="button" onClick={() => setStyle(s)} className={chipCls(style === s)}>
                {s === "All" ? "All styles" : s}
              </button>
            ))}
          </div>
          <div className="flex gap-2 overflow-x-auto pb-1">
            {DURATIONS.map((d) => (
              <button key={d.value} type="button" onClick={() => setDur(d.value)} className={chipCls(dur === d.value)}>
                {d.label}
              </button>
            ))}
          </div>
          <div className="flex gap-2 overflow-x-auto pb-1">
            {BUDGETS.map((b) => (
              <button key={b.value} type="button" onClick={() => setBudget(b.value)} className={chipCls(budget === b.value)}>
                {b.label}
              </button>
            ))}
          </div>
        </div>

        <p className="mt-8 text-[15px] font-semibold text-leaf" aria-live="polite">
          {filtered.length} package{filtered.length === 1 ? "" : "s"}
          {filtered.length === 0 ? " — try clearing a filter." : ""}
        </p>

        <div className="mt-6 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((pkg) => (
            <Link
              key={pkg.slug}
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
                <h2 className="mt-2 font-display text-[22px] font-bold leading-snug text-heading">
                  {pkg.title}
                </h2>
                <p className="mt-2 text-[15px] leading-[1.7] text-bodytext">{pkg.short}</p>
                <p className="mt-4 font-display text-[20px] font-bold text-tang">{pkg.priceLabel}</p>
                <p className="mt-1 text-[13px] text-muted">{pkg.priceNote}</p>
                <p className="link-arrow mt-4">View itinerary &amp; book →</p>
              </div>
            </Link>
          ))}
        </div>

        <p className="mt-12 rounded-2xl border border-sand bg-cream px-6 py-5 text-[15px] leading-relaxed text-bodytext">
          The Kerala Classic 4N/5D at ₹15,500 per person is our published
          offer. Other prices on this site are samples — the final price for
          your dates is confirmed on WhatsApp before you book. Message us
          with your dates and group size and we will share the price and
          the plan.
        </p>
      </div>
    </div>
  );
}
