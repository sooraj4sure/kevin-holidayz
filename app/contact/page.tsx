"use client";

import { useState } from "react";
import {
  PACKAGES,
  WHATSAPP_URL,
  PHONE_DISPLAY,
  PHONE_TEL,
  LOCATION_LABEL,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  EMAIL,
  enquiryFormWhatsAppUrl,
} from "../data";

/* Contact — trip enquiry form. Fields: name, phone, package, group
   size, preferred month, message. Client-side validation only — the
   form is NOT posted anywhere and there is no live inbox yet. On
   submit it opens WhatsApp to +91 97466 90239 in a new tab, with the
   enquiry details prefilled in the message, then shows a confirmation.
   Email: kevinholidayzkerala@gmail.com — published on the agency's
   WhatsApp business profile and Facebook page. */

const PACKAGE_TYPES = [...PACKAGES.map((p) => p.title), "Taxi only", "Not sure yet"];

export default function ContactPage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [pkg, setPkg] = useState(PACKAGE_TYPES[0]);
  const [groupSize, setGroupSize] = useState("");
  const [month, setMonth] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) {
      setError("Please fill in your name.");
      return;
    }
    setError("");
    // Open WhatsApp with the enquiry details prefilled, then confirm.
    window.open(
      enquiryFormWhatsAppUrl(name.trim(), phone.trim(), pkg, groupSize.trim(), month, message.trim()),
      "_blank",
      "noopener,noreferrer"
    );
    setSent(true);
  }

  const inputCls =
    "mt-1 w-full rounded-xl border border-sand bg-paper px-4 py-3 font-body text-[16px] text-ink outline-none focus:border-leaf";

  return (
    <div className="bg-paper">
      <div className="mx-auto max-w-[1500px] px-[6vw] pb-24 pt-28 sm:pt-32 lg:px-[4vw]">
        <p className="meta-label">Enquire</p>
        <h1 className="h-display mt-4">Tell us about your trip.</h1>
        <p className="text-large mt-4 max-w-2xl">
          Fill in the form and it opens WhatsApp with your enquiry already
          typed — just press send. For the quickest reply, message us on
          WhatsApp directly.
        </p>

        <div className="mt-12 grid gap-12 lg:grid-cols-[1.4fr_1fr]">
          {sent ? (
            <div className="rounded-2xl border-t-4 border-tang bg-cream p-8">
              <p className="font-display text-[28px] font-bold leading-snug text-heading">
                Thanks, {name.trim()}!
              </p>
              <p className="mt-4 text-[17px] leading-[1.8] text-bodytext">
                WhatsApp should have opened with your enquiry for {pkg}{" "}
                already typed — just press send in WhatsApp and we will get
                back with details and the price. If WhatsApp did not open,
                tap the button below.
              </p>
              <a
                href={enquiryFormWhatsAppUrl(name.trim(), phone.trim(), pkg, groupSize.trim(), month, message.trim())}
                target="_blank"
                rel="noreferrer"
                className="btn-solid mt-8"
              >
                Open WhatsApp →
              </a>
              <p className="mt-6">
                <button type="button" onClick={() => setSent(false)} className="link-arrow">
                  Send another enquiry →
                </button>
              </p>
            </div>
          ) : (
            <form onSubmit={submit} noValidate className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="c-name" className="font-body text-[16px] font-semibold text-ink">
                    Your name *
                  </label>
                  <input
                    id="c-name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    className={inputCls}
                  />
                </div>
                <div>
                  <label htmlFor="c-phone" className="font-body text-[16px] font-semibold text-ink">
                    Your phone
                  </label>
                  <input
                    id="c-phone"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. 98765 43210"
                    inputMode="tel"
                    className={inputCls}
                  />
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="c-type" className="font-body text-[16px] font-semibold text-ink">
                    Package *
                  </label>
                  <select
                    id="c-type"
                    value={pkg}
                    onChange={(e) => setPkg(e.target.value)}
                    className={inputCls}
                  >
                    {PACKAGE_TYPES.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="c-group" className="font-body text-[16px] font-semibold text-ink">
                    Group size
                  </label>
                  <input
                    id="c-group"
                    value={groupSize}
                    onChange={(e) => setGroupSize(e.target.value)}
                    placeholder="e.g. family of 4, 2 friends"
                    className={inputCls}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="c-month" className="font-body text-[16px] font-semibold text-ink">
                  Preferred month
                </label>
                <input
                  id="c-month"
                  type="month"
                  value={month}
                  onChange={(e) => setMonth(e.target.value)}
                  className={inputCls}
                />
              </div>

              <div>
                <label htmlFor="c-msg" className="font-body text-[16px] font-semibold text-ink">
                  Tell us more
                </label>
                <textarea
                  id="c-msg"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={4}
                  placeholder="Where would you like to go? Anything that matters to your trip…"
                  className={inputCls}
                />
              </div>

              {error && <p className="font-body text-[16px] font-bold text-red-700">{error}</p>}

              <button type="submit" className="btn-solid">
                Send Enquiry on WhatsApp →
              </button>
              <p className="text-[14px] leading-relaxed text-muted">
                This opens WhatsApp with your enquiry already typed — nothing
                is sent until you press send in WhatsApp.
              </p>
            </form>
          )}

          {/* Location + contact details */}
          <aside className="h-fit rounded-2xl bg-pine p-8">
            <p className="font-display text-[22px] font-bold text-white">Where We Are</p>
            <p className="mt-3 text-[16px] leading-[1.7] text-white/85">{LOCATION_LABEL}</p>
            <p className="mt-6 font-display text-[22px] font-bold text-white">Contact</p>
            <p className="mt-3 text-[16px] leading-[1.7] text-white/85">
              <a href={PHONE_TEL} className="transition hover:opacity-70">
                Call / WhatsApp: {PHONE_DISPLAY}
              </a>
            </p>
            <p className="mt-1 text-[16px] leading-[1.7] text-white/85">
              <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="transition hover:opacity-70">
                Chat on WhatsApp
              </a>
            </p>
            <p className="mt-1 text-[16px] leading-[1.7] text-white/85">
              <a href={`mailto:${EMAIL}`} className="transition hover:opacity-70">
                Email: {EMAIL}
              </a>
            </p>
            <p className="mt-1 text-[16px] leading-[1.7] text-white/85">
              <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" className="transition hover:opacity-70">
                Instagram: {INSTAGRAM_HANDLE}
              </a>
            </p>
            <p className="mt-6 border-t border-white/15 pt-5 text-[14px] leading-[1.7] text-white/70">
              Message us on WhatsApp — we reply with package details, prices
              and the plan for your dates.
            </p>
          </aside>
        </div>
      </div>
    </div>
  );
}
