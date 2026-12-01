"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/* Scroll-reveal wrapper: fades/slides content in the first time it enters
   the viewport (IntersectionObserver + the .reveal CSS transition).
   Content renders visible until JS mounts, so no-JS visitors still see
   everything; with reduced motion, or no IntersectionObserver support,
   it shows instantly with no animation. */

export default function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setMounted(true);
    const el = ref.current;
    if (!el) return;
    if (
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            io.disconnect();
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -32px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
      className={`${mounted && !visible ? "reveal" : "reveal is-visible"} ${className}`}
    >
      {children}
    </div>
  );
}
