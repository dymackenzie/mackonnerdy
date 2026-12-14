"use client";

import { useEffect, useRef, useState } from "react";

type Letter = { char: string; photo: string };

/**
 * The big sign-off wordmark at the bottom of every page. Each letter fills with a
 * photo on hover. Photos only start loading once the footer is close, and never on
 * touch devices where there's no hover.
 */
export function FooterMark({ letters }: { letters: Letter[] }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || !window.matchMedia("(hover: hover)").matches) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNear(true);
          obs.disconnect();
        }
      },
      { rootMargin: "400px 0px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <p
      ref={ref}
      aria-hidden
      className={`footer-mark cond mt-20 select-none md:mt-28 ${near ? "is-near" : ""}`}
    >
      {letters.map((l, i) => (
        <span key={i} style={{ "--photo": `url("${l.photo}")` } as React.CSSProperties}>
          {l.char}
        </span>
      ))}
    </p>
  );
}
