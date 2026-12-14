import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { PageHeader } from "@/components/PageHeader";
import { Container } from "@/components/ui";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Mackonner Dy for sponsorship, coaching, clinics, appearances, and media.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        title="Work With Mackonner"
        lede={`Sponsorship, coaching, clinics, appearances, and media all go to ${site.sponsorshipContactName}, and he'll get back to you by email.`}
      />

      <section className="pb-24 md:pb-32">
        <Container className="grid gap-12 md:grid-cols-[1fr_1.4fr] md:gap-16">
          <dl className="space-y-8">
            <div>
              <dt className="label text-muted">Sponsorship &amp; Media</dt>
              <dd className="mt-1">
                {site.sponsorshipContactName}
                <br />
                <a href={`mailto:${site.sponsorshipEmail}`} className="link">
                  {site.sponsorshipEmail}
                </a>
              </dd>
            </div>
            <div>
              <dt className="label text-muted">Based In</dt>
              <dd className="mt-1">{site.location}</dd>
            </div>
            <div>
              <dt className="label text-muted">Follow</dt>
              <dd className="mt-1 flex gap-5">
                {site.socials.map((s) => (
                  <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="link">
                    {s.label}
                  </a>
                ))}
              </dd>
            </div>
          </dl>

          <div className="bg-tone p-6 sm:p-10">
            <ContactForm to={site.sponsorshipEmail} />
          </div>
        </Container>
      </section>
    </>
  );
}
