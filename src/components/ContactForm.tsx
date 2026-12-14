"use client";

import { useEffect, useRef, useState } from "react";

const inputBase =
  "mt-2 w-full border-0 border-b border-ink/25 bg-transparent px-0 py-3 text-ink placeholder:text-muted transition-colors focus:border-ink focus:outline-none";

type Status = "idle" | "sending" | "sent" | "error";

/**
 * Netlify Forms. Netlify can't see forms rendered by Next.js, so the same fields live in
 * public/__forms.html (keep them in sync) and we post to that static file. Without JS the
 * form still posts there directly.
 */
export function ContactForm({ to }: { to: string }) {
  const [topic, setTopic] = useState("Sponsorship");
  const [status, setStatus] = useState<Status>("idle");
  const sentRef = useRef<HTMLParagraphElement>(null);

  // the form collapses into one line, so bring the thank-you into view and announce it
  useEffect(() => {
    if (status !== "sent") return;
    sentRef.current?.scrollIntoView({ block: "center" });
    sentRef.current?.focus({ preventScroll: true });
  }, [status]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    setStatus("sending");
    try {
      const res = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams([...data].map(([k, v]) => [k, String(v)])).toString(),
      });
      if (!res.ok) throw new Error(`form post failed: ${res.status}`);
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <p ref={sentRef} role="status" tabIndex={-1} className="lead outline-none">
        Thanks! Your message was sent.
      </p>
    );
  }

  return (
    <form
      name="contact"
      method="POST"
      action="/__forms.html"
      onSubmit={onSubmit}
      className="grid gap-8"
    >
      <input type="hidden" name="form-name" value="contact" />
      <p className="hidden">
        <label>
          Don&apos;t fill this out: <input name="bot-field" />
        </label>
      </p>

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
        <button type="submit" disabled={status === "sending"} className="btn w-fit disabled:opacity-60">
          {status === "sending" ? "Sending…" : "Send Message"}
        </button>
        {status === "error" && (
          <p role="alert" className="mt-4">
            That didn&apos;t send. Please email{" "}
            <a href={`mailto:${to}`} className="link">
              {to}
            </a>{" "}
            instead.
          </p>
        )}
      </div>
    </form>
  );
}
