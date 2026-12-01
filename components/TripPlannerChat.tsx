"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { planWhatsAppUrl, type Package } from "../app/data";
import {
  GREETING,
  QUICK_CHIPS,
  matchPackage,
  parseQuery,
} from "../lib/planner";

/* Trip Planner chat — the "bot" (like the one on travyogo.vercel.app).
   The visitor types plain words ("4 days Kerala under 16000 family")
   and the planner matches it against Kevin Holidayz's own packages,
   entirely on-device: no backend, no sign-up, no AI key. Replies with
   a matching plan (package, price, short day outline) plus a WhatsApp
   booking button with the plan prefilled. It never invents a price —
   only the published price (Kerala Classic ₹15,500) and the sample
   prices labelled as samples in app/data.ts are shown; the final price
   is always confirmed on WhatsApp. Used both as the floating widget
   (TripPlannerBot) and the home-page section. */

type ChatMsg = {
  role: "user" | "bot";
  text: string;
  plan?: {
    pkg: Package;
    reason: string;
    people?: number;
    budget?: number;
  };
};

function botReply(input: string): ChatMsg {
  const text = input.trim().toLowerCase();
  if (/^(hi+|hello|hey|namaste)/.test(text) || text.length < 3) {
    return { role: "bot", text: GREETING };
  }
  if (/\b(price|cost|rate|charges?)\b/.test(text) && !/\b(munnar|alleppey|kochi|wayanad|thekkady|vagamon|kovalam|athirappilly|kumarakom|houseboat|kerala)\b/.test(text)) {
    return {
      role: "bot",
      text: "Our Kerala Classic 4N/5D holiday is ₹15,500 per person (twin-sharing) — our published offer. Other packages on this site start from ₹5,499 per person as samples. Every final price is confirmed on WhatsApp before you book — tell me where you want to go and I will suggest a plan.",
    };
  }
  const q = parseQuery(input);
  const match = matchPackage(q);
  if (!match) {
    return {
      role: "bot",
      text: "Tell me a little more — where would you like to go, how many days, and your budget? For example: “4 days in Kerala under ₹16,000 with family”. Or tap a suggestion below.",
    };
  }
  const { pkg, reason } = match;
  return {
    role: "bot",
    text: `Here is a plan that fits${reason ? ` — ${reason}` : ""}. The day plan below is a sample; the final plan is shared on WhatsApp.`,
    plan: { pkg, reason, people: q.people, budget: q.budget },
  };
}

export default function TripPlannerChat({ idPrefix }: { idPrefix: string }) {
  const [messages, setMessages] = useState<ChatMsg[]>([
    { role: "bot", text: GREETING },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, typing]);

  useEffect(
    () => () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    },
    []
  );

  function send(text: string) {
    const value = text.trim();
    if (!value || typing) return;
    setMessages((m) => [...m, { role: "user", text: value }]);
    setInput("");
    setTyping(true);
    const reply = botReply(value);
    timerRef.current = setTimeout(() => {
      setMessages((m) => [...m, reply]);
      setTyping(false);
    }, 650);
  }

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-xl">
      {/* Header */}
      <div className="bg-pine px-5 py-4">
        <p className="font-display text-[20px] font-bold text-white">Trip Planner</p>
        <p className="mt-0.5 text-[13px] leading-snug text-white/75">
          Tell me your trip in plain words — I will build a plan from our
          packages. No sign-up.
        </p>
      </div>

      {/* Messages */}
      <div
        ref={scrollRef}
        className="flex-1 space-y-3 overflow-y-auto bg-cream/60 px-4 py-4"
        aria-live="polite"
      >
        {messages.map((m, i) =>
          m.role === "user" ? (
            <div key={i} className="bot-bubble ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-sm bg-pine px-4 py-2.5 text-[15px] leading-relaxed text-white">
              {m.text}
            </div>
          ) : (
            <div key={i} className="bot-bubble w-fit max-w-[92%]">
              <div className="rounded-2xl rounded-bl-sm bg-white px-4 py-2.5 text-[15px] leading-relaxed text-heading shadow-sm">
                {m.text}
              </div>
              {m.plan && (
                <div className="mt-2 overflow-hidden rounded-2xl border border-sand bg-white shadow-sm">
                  <div className="bg-cream px-4 py-3">
                    <p className="font-display text-[18px] font-bold leading-snug text-heading">
                      {m.plan.pkg.title}
                    </p>
                    <p className="mt-1 text-[13px] font-semibold text-leaf">
                      {m.plan.pkg.durationLabel} · {m.plan.pkg.priceLabel}
                    </p>
                    <p className="mt-0.5 text-[12px] text-muted">{m.plan.pkg.priceNote}</p>
                  </div>
                  <div className="px-4 py-3">
                    <p className="text-[13px] font-bold uppercase tracking-[0.14em] text-tang">
                      Sample day plan
                    </p>
                    <ul className="mt-2 space-y-1.5">
                      {m.plan.pkg.itinerary.slice(0, 3).map((d) => (
                        <li key={d.day} className="text-[14px] leading-snug text-bodytext">
                          <span className="font-semibold text-heading">{d.day} — {d.title}.</span>{" "}
                          {d.text}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-3 flex flex-col gap-2">
                      <a
                        href={planWhatsAppUrl(m.plan.pkg, m.plan.people, m.plan.budget)}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-solid w-full text-center !py-3 !text-[14px]"
                      >
                        Book this on WhatsApp →
                      </a>
                      <Link
                        href={`/packages/${m.plan.pkg.slug}`}
                        className="link-arrow text-center"
                      >
                        View full package →
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )
        )}
        {typing && (
          <div className="flex w-fit items-center gap-1.5 rounded-2xl rounded-bl-sm bg-white px-4 py-3 shadow-sm">
            <span className="bot-typing-dot block h-2 w-2 rounded-full bg-leaf" />
            <span className="bot-typing-dot block h-2 w-2 rounded-full bg-leaf" />
            <span className="bot-typing-dot block h-2 w-2 rounded-full bg-leaf" />
          </div>
        )}
      </div>

      {/* Quick chips */}
      <div className="flex gap-2 overflow-x-auto border-t border-sand bg-white px-3 py-2.5">
        {QUICK_CHIPS.map((chip) => (
          <button
            key={chip}
            type="button"
            onClick={() => send(chip)}
            className="shrink-0 rounded-full border border-leaf/40 bg-cream px-3 py-1.5 text-[13px] font-medium text-leaf transition hover:bg-leaf hover:text-white"
          >
            {chip}
          </button>
        ))}
      </div>

      {/* Input */}
      <form
        className="flex items-center gap-2 border-t border-sand bg-white px-3 py-3"
        onSubmit={(e) => {
          e.preventDefault();
          send(input);
        }}
      >
        <label htmlFor={`${idPrefix}-input`} className="sr-only">
          Describe your trip
        </label>
        <input
          id={`${idPrefix}-input`}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="e.g. 4 days Kerala under ₹16,000, family"
          autoComplete="off"
          className="min-w-0 flex-1 rounded-full border border-sand bg-paper px-4 py-2.5 text-[15px] text-heading outline-none placeholder:text-muted focus:border-leaf"
        />
        <button
          type="submit"
          aria-label="Send"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-tang text-white transition hover:bg-tangdark"
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
            <path d="M2.01 21 23 12 2.01 3 2 10l15 2-15 2z" />
          </svg>
        </button>
      </form>
    </div>
  );
}
