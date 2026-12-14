"use client";

import { useEffect, useRef } from "react";
import { cloudinaryVideoPoster, cloudinaryVideoSmall } from "@/lib/util";

type Props = {
  /** Video URL: a Cloudinary delivery URL or a local /media/... path. Empty = ink backdrop only. */
  src?: string;
  /** Optional poster image. If omitted, derived from a Cloudinary src automatically. */
  poster?: string;
  children: React.ReactNode;
};

/**
 * Full-bleed hero video, muted and looping under a dark veil. As the page scrolls
 * the frame pulls in from the edges (.hero-frame in globals.css). Respects
 * prefers-reduced-motion (pauses on the poster frame).
 */
export function HeroVideo({ src, poster, children }: Props) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const hasVideo = Boolean(src);
  const resolvedPoster = poster || cloudinaryVideoPoster(src);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      v.removeAttribute("autoplay");
      v.pause();
    } else {
      v.play().catch(() => {
        /* autoplay may be blocked; the poster stays */
      });
    }
  }, []);

  return (
    <section className="relative isolate flex min-h-[100svh] items-end overflow-hidden">
      <div className="hero-frame absolute inset-0 -z-10 bg-ink">
        {hasVideo && (
          <video
            ref={videoRef}
            className="absolute inset-0 h-full w-full object-cover opacity-75"
            src={cloudinaryVideoSmall(src)}
            poster={resolvedPoster}
            muted
            loop
            autoPlay
            playsInline
            preload="metadata"
          />
        )}
        {/* veil so the name and header stay readable */}
        <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/10 to-ink/50" />
      </div>

      {children}
    </section>
  );
}
