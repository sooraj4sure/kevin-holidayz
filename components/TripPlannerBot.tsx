"use client";

import { useState } from "react";
import TripPlannerChat from "./TripPlannerChat";

/* Floating Trip Planner bot — bottom-LEFT on every page (WhatsApp sits
   bottom-right, so the two never collide). A round green button with a
   "Plan my trip" label opens a chat panel above it. The chat itself
   lives in TripPlannerChat and is also used inline on the home page. */

export default function TripPlannerBot() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {open && (
        <div className="fixed bottom-24 left-4 z-50 h-[min(68vh,560px)] w-[min(92vw,380px)] sm:left-5">
          <TripPlannerChat idPrefix="bot-float" />
        </div>
      )}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close trip planner" : "Open trip planner"}
        aria-expanded={open}
        className="fixed bottom-5 left-4 z-50 flex items-center gap-2 rounded-full bg-pine py-3 pl-4 pr-5 text-white shadow-lg transition hover:bg-pinedark sm:left-5"
      >
        {open ? (
          <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
            <path d="M18.3 5.71 12 12.01l-6.3-6.3-1.41 1.41 6.3 6.3-6.3 6.3 1.41 1.41 6.3-6.3 6.3 6.3 1.41-1.41-6.3-6.3 6.3-6.3z" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
            <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-9 9H7V9h4v2zm6 0h-4V9h4v2zm-6 4H7v-2h4v2zm6 0h-4v-2h4v2z" />
          </svg>
        )}
        <span className="text-[14px] font-semibold">
          {open ? "Close planner" : "Plan my trip"}
        </span>
      </button>
    </>
  );
}
