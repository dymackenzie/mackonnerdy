import type { Metadata } from "next";
import Image from "next/image";
import { MediaThumb } from "@/components/MediaThumb";
import { PageHeader } from "@/components/PageHeader";
import { Placeholder } from "@/components/Placeholder";
import { Rail } from "@/components/Rail";
import { SponsorLogo } from "@/components/SponsorLogo";
import { Container, CTA } from "@/components/ui";
import { media } from "@/content/media";
import { sponsors } from "@/content/sponsors";
import { team } from "@/content/team";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Media & Partners",
  description:
    "Press coverage, match highlights, interviews, and partnership opportunities with Mackonner Dy.",
  alternates: { canonical: "/media" },
};

// Featured = first item; the rest feed the horizontal rails.
const featuredPress = media.press[0];
const pressRail = [
  ...media.press.slice(1).map((p) => ({
    title: p.title,
    meta: undefined as string | undefined,
    href: p.href,
    image: p.image as string | undefined,
  })),
  ...media.articles.map((a) => ({
    title: a.source,
    meta: a.date,
    href: a.href,
    image: undefined as string | undefined,
  })),
];

const ALL_PRESS_HREF =
  "https://www.google.com/search?q=Mackonner+Dy+pickleball&tbm=nws";

export default function MediaPage() {
  return (
    <>
      <PageHeader title={media.title} />

      {/* ---------- FEATURED VIDEO ---------- */}
      <section className="pb-20 md:pb-28">
        <Container>
          <a href={media.highlight.href} target="_blank" rel="noreferrer" className="group block">
            <div className="relative aspect-video overflow-hidden bg-ink">
              <MediaThumb
                poster={media.highlight.poster}
                href={media.highlight.href}
                label={media.highlight.label}
                tone="dark"
                className="h-full w-full transition-transform duration-700 group-hover:scale-[1.02]"
              />
            </div>
            <p className="mt-4 max-w-3xl font-medium">{media.highlight.title}</p>
            <p className="label mt-1 text-muted">{media.highlight.label}</p>
          </a>
        </Container>
      </section>

      {/* ---------- FEATURED PRESS ---------- */}
      <section className="pb-20 md:pb-28">
        <Container>
          <a
            href={featuredPress.href}
            target="_blank"
            rel="noreferrer"
            className="group grid items-center gap-8 md:grid-cols-2 md:gap-12"
          >
            <div className="relative aspect-[16/10] overflow-hidden bg-tone">
              <MediaThumb
                poster={featuredPress.image}
                label="Press"
                tone="warm"
                className="absolute inset-0 h-full w-full transition-transform duration-700 group-hover:scale-[1.02]"
              />
            </div>
            <div>
              <h2 className="lead">{featuredPress.title}</h2>
              <span className="link mt-6 inline-block text-[15px] font-medium">
                Read the story
              </span>
            </div>
          </a>
        </Container>
      </section>

      {/* ---------- VIDEO RAIL ---------- */}
      <section className="pb-20 md:pb-28">
        <Container>
          <h2 className="h2">Watch Mackonner Play</h2>
        </Container>
        <Rail className="mt-8 cursor-grab select-none gap-3">
          {media.videos.map((v, i) => (
            <a
              key={`${v.title}-${i}`}
              href={v.href}
              target="_blank"
              rel="noreferrer"
              className="group block w-[64vw] max-w-[260px] sm:w-[240px]"
            >
              <div className="relative aspect-[9/16] overflow-hidden bg-ink">
                <MediaThumb
                  poster={v.image}
                  href={v.href}
                  label={v.title}
                  tone="dark"
                  className="h-full w-full transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
              <p className="mt-3 text-[15px] leading-snug">{v.title}</p>
            </a>
          ))}
        </Rail>
      </section>

      {/* ---------- PRESS RAIL ---------- */}
      <section className="pb-20 md:pb-28">
        <Container className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="h2">Press &amp; Coverage</h2>
          <a href={ALL_PRESS_HREF} target="_blank" rel="noreferrer" className="link text-[15px] font-medium">
            See All Press
          </a>
        </Container>
        <Rail className="mt-8 cursor-grab select-none gap-4">
          {pressRail.map((c, i) => (
            <a
              key={`${c.title}-${i}`}
              href={c.href}
              target="_blank"
              rel="noreferrer"
              className="group block w-[78vw] max-w-[340px] sm:w-[330px]"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-tone">
                {c.image ? (
                  <MediaThumb
                    poster={c.image}
                    label={c.title}
                    tone="warm"
                    className="h-full w-full transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                ) : (
                  <Placeholder label="Press" tone="warm" className="h-full w-full" />
                )}
              </div>
              <p className="mt-3 text-[15px] leading-snug">{c.title}</p>
              {c.meta && <p className="label mt-1 text-muted">{c.meta}</p>}
            </a>
          ))}
        </Rail>
      </section>

      {/* ---------- THE TEAM ---------- */}
      <section className="pb-20 md:pb-28">
        <Container>
          <h2 className="h2">{team.title}</h2>
          <p className="mt-4 max-w-xl text-muted">{team.lede}</p>

          <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-4">
            {team.members.map((m) => (
              <article key={m.name}>
                <div className="relative aspect-square overflow-hidden bg-tone">
                  {m.image ? (
                    <Image
                      src={m.image}
                      alt={m.name}
                      fill
                      sizes="(min-width: 1024px) 300px, (min-width: 640px) 33vw, 50vw"
                      style={{ objectPosition: m.focus ?? "center" }}
                      className="object-cover"
                    />
                  ) : (
                    <Placeholder label={m.name} className="h-full w-full" />
                  )}
                </div>
                <h3 className="mt-3 font-semibold leading-snug">{m.name}</h3>
                <p className="label mt-1 text-muted">{m.role}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* ---------- PARTNERS ---------- */}
      <section id="partners" className="scroll-mt-24 pb-24 md:pb-32">
        <Container>
          <h2 className="display max-w-4xl">{sponsors.title}</h2>
          <p className="mt-6 max-w-xl text-muted">{sponsors.lede}</p>

          {/* current sponsors */}
          <div className="mt-12 grid grid-cols-2 gap-2 lg:grid-cols-4">
            {sponsors.current.map((s) => (
              <div key={s.name} className="flex min-h-40 flex-col justify-between gap-8 bg-tone p-6">
                <SponsorLogo
                  name={s.name}
                  logo={s.logo}
                  url={s.url}
                  imgClassName="h-12 w-auto max-w-[10rem] object-contain"
                  textClassName="cond text-2xl"
                />
                <p className="label text-muted">{s.note}</p>
              </div>
            ))}
          </div>

          {/* categories + opportunities */}
          <div className="mt-16 grid gap-10 md:grid-cols-2">
            <div>
              <h3 className="font-semibold">Seeking Partners In</h3>
              <ul className="mt-4 space-y-1.5">
                {sponsors.categories.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-semibold">Sponsorship Opportunities</h3>
              <ul className="mt-4 grid gap-x-8 gap-y-1.5 sm:grid-cols-2">
                {sponsors.opportunities.map((o) => (
                  <li key={o}>{o}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-16">
            <p className="max-w-xl">
              For sponsorship opportunities please contact {site.sponsorshipContactName} at{" "}
              <a href={`mailto:${site.sponsorshipEmail}`} className="link">
                {site.sponsorshipEmail}
              </a>
              .
            </p>
            <CTA href={`mailto:${site.sponsorshipEmail}`} external className="mt-7">
              Partner With Mackonner
            </CTA>
          </div>
        </Container>
      </section>
    </>
  );
}
