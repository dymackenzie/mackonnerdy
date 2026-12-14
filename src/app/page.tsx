import Image from "next/image";
import Link from "next/link";
import { HeroVideo } from "@/components/HeroVideo";
import { Highlighted } from "@/components/Highlighted";
import { Placeholder } from "@/components/Placeholder";
import { Rail } from "@/components/Rail";
import { SponsorLogo } from "@/components/SponsorLogo";
import { Container, CTA } from "@/components/ui";
import { home } from "@/content/home";
import { sponsors } from "@/content/sponsors";

export default function HomePage() {
  return (
    <>
      {/* ---------- HERO ---------- */}
      <HeroVideo src={home.heroVideoSrc} poster={home.heroVideoPoster}>
        <Container className="grid gap-8 pb-14 pt-32 text-paper md:grid-cols-[1fr_auto] md:items-end md:pb-20">
          <h1 className="display">
            Mackonner <span className="text-volt">Dy</span>
          </h1>
          <div className="max-w-xs md:pb-2">
            <p className="text-paper/85">{home.heroTagline}</p>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4">
              <CTA href="/contact" variant="light">
                Sponsor Mackonner
              </CTA>
              <Link href="/about" className="link text-[15px] font-medium">
                Read his story
              </Link>
            </div>
          </div>
        </Container>
      </HeroVideo>

      {/* ---------- INTRO ---------- */}
      <section className="py-24 md:py-32">
        <Container className="grid items-start gap-12 md:grid-cols-[2fr_1fr] md:gap-16">
          <p className="lead">
            <Highlighted text={home.intro} />
          </p>
          <figure>
            <div className="relative aspect-[4/5] overflow-hidden bg-tone">
              {home.portrait.image ? (
                <Image
                  src={home.portrait.image}
                  alt={home.portrait.alt}
                  fill
                  sizes="(min-width: 768px) 400px, 100vw"
                  className="object-cover"
                />
              ) : (
                <Placeholder label="Mackonner Dy" className="h-full w-full" />
              )}
            </div>
            <figcaption className="label mt-3 text-muted">{home.portrait.caption}</figcaption>
          </figure>
        </Container>
      </section>

      {/* ---------- RECORD ---------- */}
      <section className="bg-ink text-paper">
        <Container className="grid grid-cols-2 gap-x-6 gap-y-12 py-20 md:grid-cols-4 md:py-24">
          {home.stats.map((s) => (
            <div key={s.label}>
              <p className="display text-volt">{s.value}</p>
              <p className="label mt-4 max-w-[14rem] text-paper/70">{s.label}</p>
            </div>
          ))}
        </Container>
      </section>

      {/* ---------- PHOTO ROW (drag sideways) ---------- */}
      <section aria-label="Photos" className="pt-24 md:pt-32">
        <Rail className="cursor-grab select-none gap-3">
          {home.gallery.map((g) => (
            <figure key={g.image}>
              <Image
                src={g.image}
                alt={`Mackonner Dy, ${g.caption}`}
                // real ratio takes over once loaded, the row only fixes the height
                width={1200}
                height={1200}
                sizes="(min-width: 768px) 760px, 540px"
                className="h-[300px] w-auto object-cover md:h-[420px]"
              />
              <figcaption className="label mt-3 text-muted">{g.caption}</figcaption>
            </figure>
          ))}
        </Rail>
      </section>

      {/* ---------- BIO ---------- */}
      <section className="py-24 md:py-32">
        <Container className="grid items-start gap-12 md:grid-cols-[5fr_7fr] md:gap-20">
          <div className="relative aspect-[4/5] overflow-hidden bg-tone">
            <Image
              src={home.bio.image}
              alt="Mackonner Dy holding a pickleball"
              fill
              sizes="(min-width: 768px) 500px, 100vw"
              className="object-cover"
            />
          </div>
          <div>
            <h2 className="h2">{home.bio.heading}</h2>
            <div className="mt-8 max-w-[60ch] space-y-5">
              {home.bio.body.map((p, i) => (
                <p key={i}>
                  <Highlighted text={p} />
                </p>
              ))}
            </div>
            <CTA href="/about" className="mt-9">
              Mackonner&apos;s Journey
            </CTA>
          </div>
        </Container>
      </section>

      {/* ---------- PARTNERS ---------- */}
      <section aria-label="Partners" className="bg-tone">
        <Container className="flex flex-wrap items-center justify-between gap-x-12 gap-y-8 py-14">
          {sponsors.current.map((s) => (
            <SponsorLogo
              key={s.name}
              name={s.name}
              logo={s.logo}
              url={s.url}
              imgClassName="h-12 w-auto max-w-[10rem] object-contain transition duration-300 md:h-14 [@media(hover:hover)]:opacity-80 [@media(hover:hover)]:grayscale [@media(hover:hover)]:hover:opacity-100 [@media(hover:hover)]:hover:grayscale-0"
              textClassName="cond text-2xl"
            />
          ))}
        </Container>
      </section>
    </>
  );
}
