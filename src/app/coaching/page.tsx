import type { Metadata } from "next";
import Image from "next/image";
import { PageHeader } from "@/components/PageHeader";
import { Container, CTA } from "@/components/ui";
import { coaching } from "@/content/coaching";

export const metadata: Metadata = {
  title: "Coaching / Clinics",
  description:
    "Private coaching, group clinics, and appearances with Canadian pickleball champion Mackonner Dy.",
  alternates: { canonical: "/coaching" },
};

export default function CoachingPage() {
  return (
    <>
      <PageHeader title={coaching.title} lede={coaching.lede} />

      {/* ---------- PHOTO ---------- */}
      <Container>
        <div className="relative aspect-[3/2] overflow-hidden bg-tone md:aspect-[2/1]">
          <Image
            src={coaching.image}
            alt="Mackonner Dy holding out a pickleball on an indoor court"
            fill
            sizes="(min-width: 1280px) 1216px, 100vw"
            loading="eager"
            className="object-cover object-[center_35%]"
          />
        </div>
      </Container>

      {/* ---------- OFFERINGS ---------- */}
      <section className="py-24 md:py-32">
        <Container className="space-y-14">
          {coaching.offerings.map((o) => (
            <div key={o.title} className="grid gap-4 md:grid-cols-[5fr_7fr] md:gap-16">
              <h2 className="h2">{o.title}</h2>
              <p className="max-w-[60ch]">{o.body}</p>
            </div>
          ))}

          <div className="grid gap-4 md:grid-cols-[5fr_7fr] md:gap-16">
            <h2 className="font-semibold">Who It&apos;s For</h2>
            <ul className="flex flex-wrap gap-x-8 gap-y-2">
              {coaching.audience.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* ---------- BOOK ---------- */}
      <section className="bg-tone">
        <Container className="flex flex-col items-start justify-between gap-8 py-20 md:flex-row md:items-end md:py-24">
          <h2 className="h2 max-w-3xl">Book Mackonner for a lesson, clinic or event.</h2>
          <CTA href="/contact">Book a Session</CTA>
        </Container>
      </section>
    </>
  );
}
