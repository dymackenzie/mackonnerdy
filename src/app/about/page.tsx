import type { Metadata } from "next";
import Image from "next/image";
import { PageHeader } from "@/components/PageHeader";
import { Placeholder } from "@/components/Placeholder";
import { Container, CTA } from "@/components/ui";
import { journey } from "@/content/journey";
import { results } from "@/content/results";

export const metadata: Metadata = {
  title: "About",
  description:
    "Mackonner Dy's journey from the community courts of British Columbia to the professional pickleball world stage, plus his results and rankings.",
  alternates: { canonical: "/about" },
};

// Group tournaments by year ("Apr 2026" -> "2026"). A Map keeps the newest-first
// order of data.json; a plain object would sort the year keys ascending.
type Tournament = (typeof results.tournaments)[number];
const byYear = new Map<string, Tournament[]>();
for (const t of results.tournaments) {
  const year = t.date.slice(-4);
  byYear.set(year, [...(byYear.get(year) ?? []), t]);
}

export default function AboutPage() {
  return (
    <>
      <PageHeader title={journey.title} lede={journey.lede} />

      {/* ---------- ORIGINS ---------- */}
      <section className="pb-24 md:pb-32">
        <Container className="grid gap-14 md:grid-cols-3 md:gap-8">
          {journey.phases.map((phase, i) => (
            <article key={phase.title}>
              <div className="relative aspect-[4/5] overflow-hidden bg-tone">
                {phase.image ? (
                  <Image
                    src={phase.image}
                    alt={phase.title}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    loading={i === 0 ? "eager" : "lazy"}
                    className="object-cover"
                  />
                ) : (
                  <Placeholder label={phase.tag} className="h-full w-full" />
                )}
              </div>
              <h2 className="mt-6 font-semibold leading-snug">{phase.title}</h2>
              <p className="mt-3">{phase.body}</p>
            </article>
          ))}
        </Container>
      </section>

      {/* ---------- PULL QUOTE ---------- */}
      <section className="bg-tone">
        <Container className="py-20 md:py-28">
          <blockquote className="lead max-w-4xl">“{journey.pullQuote}”</blockquote>
        </Container>
      </section>

      {/* ---------- THE CLIMB ---------- */}
      <section className="py-24 md:py-32">
        <Container className="space-y-16">
          {journey.chapters.map((c) => (
            <div key={c.heading} className="grid gap-5 md:grid-cols-[5fr_7fr] md:gap-16">
              <h2 className="h2">{c.heading}</h2>
              <p className="max-w-[60ch]">{c.body}</p>
            </div>
          ))}
        </Container>
      </section>

      {/* ---------- RESULTS & RANKINGS ---------- */}
      <section id="results" className="scroll-mt-24 pb-24 md:pb-32">
        <Container>
          <h2 className="display">{results.title}</h2>

          <div className="mt-12 grid grid-cols-2 gap-2 lg:grid-cols-4">
            {results.rankings.map((r) => (
              <div key={r.label} className="bg-tone p-6">
                <p className="h2">{r.value}</p>
                <p className="label mt-3 text-muted">{r.label}</p>
              </div>
            ))}
          </div>

          <div className="mt-16 overflow-x-auto">
            <table className="w-full border-collapse text-left sm:min-w-[44rem]">
              <thead>
                <tr className="label text-muted">
                  {["Event", "Discipline", "Location", "Date", "Result"].map((h) => (
                    <th
                      key={h}
                      scope="col"
                      // phones keep Event, Date and Result; discipline moves under the event
                      className={`pb-2 pr-6 font-normal ${
                        h === "Discipline" || h === "Location" ? "hidden sm:table-cell" : ""
                      }`}
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              {[...byYear].map(([year, rows]) => (
                <tbody key={year}>
                  <tr>
                    <th colSpan={5} scope="rowgroup" className="h2 pb-3 pt-10">
                      {year}
                    </th>
                  </tr>
                  {rows.map((t) => (
                    <tr key={`${t.event}-${t.surface}`} className="transition-colors hover:bg-tone">
                      <td className="py-2.5 pr-6">
                        {t.event}
                        <span className="block text-muted sm:hidden">{t.surface}</span>
                        <span className="block text-muted sm:hidden">{t.location}</span>
                      </td>
                      <td className="hidden py-2.5 pr-6 text-muted sm:table-cell">{t.surface}</td>
                      <td className="hidden py-2.5 pr-6 text-muted sm:table-cell">{t.location}</td>
                      <td className="label whitespace-nowrap py-2.5 pr-6 text-muted">{t.date}</td>
                      <td className="label py-2.5">
                        <span className={t.result === "Gold" ? "mark" : ""}>{t.result}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              ))}
            </table>
          </div>
          <p className="label mt-8 text-muted">{results.note}</p>

          <CTA href="/contact" className="mt-10">
            Work With Mackonner
          </CTA>
        </Container>
      </section>
    </>
  );
}
