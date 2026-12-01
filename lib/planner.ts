// Trip Planner bot — client-side only, no backend, no AI key.
// Parses plain-word queries ("4 days Kerala under 12000 family") and
// matches them against Kevin Holidayz's own packages. It NEVER invents
// a price: only the published price (Kerala Classic ₹15,500) and the
// sample prices labelled as samples in app/data.ts are used; the final
// price is always confirmed on WhatsApp.

import { PACKAGES, type Package } from "../app/data";

export type ParsedQuery = {
  destination?: string; // a Kerala place, e.g. Munnar | Alleppey | Kochi
  spot?: string; // munnar | alleppey | houseboat | kochi | wayanad | thekkady | vagamon | kovalam | athirappilly | kumarakom
  days?: number;
  budget?: number;
  people?: number;
  vibes: string[];
};

const DEST_WORDS: [RegExp, string][] = [
  [/\b(munnar)\b/, "Munnar"],
  [/\b(alleppey|alappuzha)\b/, "Alleppey"],
  [/\b(kochi|cochin|fort kochi)\b/, "Kochi"],
  [/\b(wayanad)\b/, "Wayanad"],
  [/\b(thekkady|periyar)\b/, "Thekkady"],
  [/\b(vagamon)\b/, "Vagamon"],
  [/\b(kovalam)\b/, "Kovalam"],
  [/\b(athirappilly)\b/, "Athirappilly"],
  [/\b(kumarakom)\b/, "Kumarakom"],
  [/\b(kerala)\b/, "Kerala"],
];

const SPOT_WORDS: [RegExp, string][] = [
  [/\bmunnar\b/, "munnar"],
  [/\balleppey|alappuzha\b/, "alleppey"],
  [/\bhouseboat\b/, "houseboat"],
  [/\bkochi|cochin\b/, "kochi"],
  [/\bwayanad\b/, "wayanad"],
  [/\bthekkady|periyar\b/, "thekkady"],
  [/\bvagamon\b/, "vagamon"],
  [/\bkovalam\b/, "kovalam"],
  [/\bathirappilly\b/, "athirappilly"],
  [/\bkumarakom\b/, "kumarakom"],
  [/\bwaterfall\b/, "athirappilly"],
  [/\bbeach\b/, "kovalam"],
  [/\btea garden\b/, "munnar"],
];

const VIBE_WORDS: [RegExp, string][] = [
  [/\bfamily\b/, "family"],
  [/\bhoneymoon\b/, "couple"],
  [/\bcouple\b/, "couple"],
  [/\bfriends?\b/, "friends"],
  [/\badventure\b/, "adventure"],
  [/\bbeach\b/, "beach"],
  [/\brelax|chill|slow|peaceful\b/, "relax"],
  [/\bhill/, "hills"],
  [/\bbudget|cheap|affordable|low cost\b/, "budget"],
];

export function parseQuery(input: string): ParsedQuery {
  const text = ` ${input.toLowerCase()} `;
  const q: ParsedQuery = { vibes: [] };

  for (const [re, dest] of DEST_WORDS) if (re.test(text)) q.destination = dest;
  for (const [re, spot] of SPOT_WORDS) {
    if (re.test(text)) {
      q.spot = spot;
      if (!q.destination) q.destination = "Kerala";
    }
  }

  // Days: "4 days", "5 nights", "a week", "weekend"
  const dayMatch = text.match(/(\d+)\s*(?:day|night|din|raat)/);
  if (dayMatch) q.days = parseInt(dayMatch[1], 10);
  else if (/\bweekend\b/.test(text)) q.days = 2;
  else if (/\ba week\b|\b7 days\b/.test(text)) q.days = 7;

  // Budget: "under 12000", "₹12,000", "12k", "budget 10000"
  const budgetMatch =
    text.match(/(?:under|below|within|budget|rs\.?|₹)\s*(\d[\d,]*)\s*(k|thousand)?/) ||
    text.match(/(\d[\d,]*)\s*k\b/);
  if (budgetMatch) {
    let n = parseInt(budgetMatch[1].replace(/,/g, ""), 10);
    if (budgetMatch[2]) n *= 1000;
    if (n >= 1000 && n <= 500000) q.budget = n;
  }

  // People: "4 people", "3 friends", "couple", "family of 5"
  const peopleMatch = text.match(
    /(\d+)\s*(?:people|persons?|travellers?|travelers?|friends|adults|kids|children|members)/
  );
  if (peopleMatch) q.people = parseInt(peopleMatch[1], 10);
  else if (/\bcouple\b|\bhoneymoon\b/.test(text)) q.people = 2;
  else if (/\bfamily\b/.test(text)) q.people = 4;

  for (const [re, vibe] of VIBE_WORDS) {
    if (re.test(text) && !q.vibes.includes(vibe)) q.vibes.push(vibe);
  }
  return q;
}

export type Match = {
  pkg: Package;
  reason: string;
  score: number;
};

export function matchPackage(q: ParsedQuery): Match | null {
  const hasSignal =
    q.destination || q.spot || q.days || q.budget || q.vibes.length > 0;
  if (!hasSignal) return null;

  const scored: Match[] = PACKAGES.map((pkg) => {
    let score = 0;
    const reasons: string[] = [];

    // Destination / spot
    if (q.destination && q.destination !== "Kerala") {
      if (pkg.destination.includes(q.destination)) {
        score += 4;
        reasons.push(q.destination);
      }
    } else if (q.destination === "Kerala") {
      score += 1;
      reasons.push("Kerala");
    }
    if (q.spot) {
      const title = pkg.title.toLowerCase();
      const slug = pkg.slug;
      if (
        title.includes(q.spot) ||
        slug.includes(q.spot.replace(" ", "-")) ||
        (q.spot === "houseboat" && slug.includes("houseboat")) ||
        (q.spot === "houseboat" && pkg.style === "Backwaters")
      ) {
        score += 4;
        reasons.push(q.spot);
      }
    }

    // Days
    if (q.days) {
      if (pkg.days === q.days) {
        score += 3;
        reasons.push(`${q.days} day${q.days > 1 ? "s" : ""}`);
      } else if (pkg.days && Math.abs(pkg.days - q.days) <= 1) {
        score += 2;
        reasons.push(`${q.days} day${q.days > 1 ? "s" : ""}`);
      } else if (pkg.days === null && q.days > 1) {
        score += 1; // flexible packages fit multi-day asks
      }
    }

    // Budget — published/sample prices only; never excluded for price
    if (q.budget && pkg.pricePerPerson) {
      if (pkg.pricePerPerson <= q.budget) {
        score += 3;
        reasons.push(`fits your ₹${q.budget.toLocaleString("en-IN")} budget`);
      } else if (pkg.pricePerPerson <= q.budget * 1.25) {
        score += 1;
      } else {
        score -= 3;
      }
    }

    // Vibes
    for (const vibe of q.vibes) {
      if (pkg.bestFor.includes(vibe)) {
        score += 1;
        reasons.push(vibe);
      }
    }

    return { pkg, score, reason: reasons.join(" · ") };
  });

  scored.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    // Tie-break: flagship Kerala Classic first, then lower price
    if (a.pkg.slug === "kerala-classic-4n-5d") return -1;
    if (b.pkg.slug === "kerala-classic-4n-5d") return 1;
    return (a.pkg.pricePerPerson ?? 999999) - (b.pkg.pricePerPerson ?? 999999);
  });

  const best = scored[0];
  if (!best || best.score <= 0) return null;
  return best;
}

export const QUICK_CHIPS = [
  "Kerala 4 days under ₹16,000",
  "Family trip to Kerala",
  "Houseboat stay in Alleppey",
  "Munnar hills trip",
  "Beach holiday in Kovalam",
];

export const GREETING =
  "Hi! I am Kevin Holidayz's trip planner. Tell me your trip in plain words — where, how many days, your budget, and who is travelling. For example: “4 days in Kerala under ₹16,000 with family”.";
