"use client";

import { useEffect, useState } from "react";

// The first load skips the cover. Client navigations remount this template, so they get it.
let hasLoaded = false;

export default function Template({ children }: { children: React.ReactNode }) {
  const [cover] = useState(hasLoaded);

  useEffect(() => {
    hasLoaded = true;
  }, []);

  return (
    <>
      {cover && (
        <div className="page-cover" aria-hidden>
          <span className="cond text-[clamp(3rem,7vw,5.5rem)] leading-none">MD</span>
        </div>
      )}
      {children}
    </>
  );
}
