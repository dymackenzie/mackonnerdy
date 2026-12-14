import Link from "next/link";

/* ---- Layout container ---- */
export function Container({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-7xl px-6 sm:px-8 ${className}`}>
      {children}
    </div>
  );
}

/* ---- Button / CTA ---- */
type BtnProps = {
  href: string;
  children: React.ReactNode;
  // light = paper fill, for dark sections
  variant?: "solid" | "light";
  className?: string;
  external?: boolean;
};

export function CTA({
  href,
  children,
  variant = "solid",
  className = "",
  external = false,
}: BtnProps) {
  const classes = `btn ${variant === "light" ? "btn-light" : ""} ${className}`;

  if (external) {
    return (
      <a href={href} className={classes} target="_blank" rel="noreferrer">
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
