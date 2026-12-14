"use client";

import { useState } from "react";

const inputBase =
  "mt-2 w-full border-0 border-b border-ink/25 bg-transparent px-0 py-3 text-ink placeholder:text-muted transition-colors focus:border-ink focus:outline-none";

/**
 * The site is on Vercel with no backend, so sending opens the visitor's email app with
 * everything filled in. Without JS the form's mailto action does the same, just plainer.
 * shortcut: some mail apps cut mailto bodies past ~2000 characters, swap in a send route (e.g. Resend) if messages get long
 */
export function ContactForm({ to }: { to: string }) {
  const [topic, setTopic] = useState("Sponsorship");
  const [mailto, setMailto] = useState<string | null>(null);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "");
    const email = String(data.get("email") ?? "");
    const message = String(data.get("message") ?? "");
    const subject = `${topic} inquiry from ${name}`;
    const body = `${message}\n\n${name}\n${email}`;
    const url = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setMailto(url);
    window.location.href = url;
  }

  return (
    <form
      method="POST"
      action={`mailto:${to}`}
      encType="text/plain"
      onSubmit={onSubmit}
      className="grid gap-8"
    >
      <div className="grid gap-8 sm:grid-cols-2">
        <label className="block">
          <span className="label text-muted">Name</span>
          <input name="name" required className={inputBase} placeholder="Your name" />
        </label>
        <label className="block">
          <span className="label text-muted">Email</span>
          <input
            type="email"
            name="email"
            required
            className={inputBase}
            placeholder="you@email.com"
          />
        </label>
      </div>

      <fieldset>
        <legend className="label text-muted">Inquiry</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {["Sponsorship", "Coaching", "Clinic / Appearance", "Media"].map((t) => (
            <button
              key={t}
              type="button"
              aria-pressed={topic === t}
              onClick={() => setTopic(t)}
              className={`px-4 py-2 text-[15px] transition-colors ${
                topic === t ? "bg-ink text-paper" : "bg-paper text-ink hover:bg-paper/60"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
        <input type="hidden" name="topic" value={topic} />
      </fieldset>

      <label className="block">
        <span className="label text-muted">Message</span>
        <textarea
          name="message"
          required
          rows={5}
          className={`${inputBase} resize-none`}
          placeholder="Tell Mackonner about your brand, event, or request…"
        />
      </label>

      <div>
        <button type="submit" className="btn w-fit">
          Send Message
        </button>
        {mailto && (
          <p role="status" className="mt-4">
            Your email app should open with the message ready to send. If it didn&apos;t, email{" "}
            <a href={mailto} className="link">
              {to}
            </a>
            .
          </p>
        )}
      </div>
    </form>
  );
}
