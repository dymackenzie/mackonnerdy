import Link from "next/link";
import { getImageProps } from "next/image";
import { home } from "@/content/home";
import { journey } from "@/content/journey";
import { nav, site } from "@/content/site";
import { FooterMark } from "./FooterMark";
import { Container } from "./ui";

// The sign-off letters borrow photos that are already on the site
const photos = [
  ...new Set([
    ...home.gallery.map((g) => g.image),
    ...journey.phases.map((p) => p.image),
    home.portrait.image,
    home.bio.image,
  ]),
];

const letters = [..."MACKONNER"].map((char, i) => ({
  char,
  // small optimized copy, a letter is only a few hundred px wide
  photo: getImageProps({ src: photos[i % photos.length], alt: "", width: 320, height: 320 })
    .props.src,
}));

export function Footer() {
  return (
    <footer className="relative z-10 mt-auto overflow-hidden bg-ink text-paper">
      <Container className="grid gap-12 pt-20 md:grid-cols-[1.4fr_1fr_1fr] md:pt-24">
        <div>
          <p className="h2 max-w-sm">{site.tagline}</p>
          <p className="label mt-6 text-paper/60">
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
        </div>

        <ul className="space-y-2 text-[15px]">
          {nav.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="link-underline">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <ul className="space-y-2 text-[15px]">
          {site.socials.map((s) => (
            <li key={s.label}>
              <a href={s.href} target="_blank" rel="noreferrer" className="link-underline">
                {s.label}
              </a>
            </li>
          ))}
          <li>
            <a href={`mailto:${site.sponsorshipEmail}`} className="link-underline">
              Sponsorship Inquiries
            </a>
          </li>
          <li className="pt-4 text-paper/60">
            Sponsorship &amp; media
            <br />
            {site.sponsorshipContactName}
            <br />
            {site.sponsorshipEmail}
          </li>
          <li className="text-paper/60">{site.location}</li>
        </ul>
      </Container>

      <FooterMark letters={letters} />
    </footer>
  );
}
