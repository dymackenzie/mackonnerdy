import { extractFileName } from "@/lib/util";

type Props = {
  /** Intended final asset path, e.g. /media/journey/IMG_2448.JPG */
  src?: string;
  /** Short human label shown on the placeholder */
  label?: string;
  className?: string;
  /** tone: warm (paper) or dark (ink) */
  tone?: "dark" | "warm";
};

/**
 * Flat stand-in for a missing photo. Does NOT request the file (avoids broken-image
 * 404s while real assets are pending). When you drop the real file in /public/media,
 * replace <Placeholder /> with next/image pointing at the same `src`.
 */
export function Placeholder({ src, label, className = "", tone = "dark" }: Props) {
  const file = src ? extractFileName(src) : undefined;
  const colors = tone === "dark" ? "bg-ink text-paper/70" : "bg-tone text-muted";

  return (
    <div
      className={`flex flex-col items-center justify-center gap-2 px-6 text-center ${colors} ${className}`}
      aria-hidden="true"
    >
      {label && <span>{label}</span>}
      {file && <span className="label opacity-70">{file}</span>}
    </div>
  );
}
