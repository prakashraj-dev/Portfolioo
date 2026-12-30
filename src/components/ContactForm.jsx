"use client";
import { useState } from "react";

const field = "mt-1 w-full rounded-xl border border-slate-500 bg-white px-4 py-3 font-normal";

export default function ContactForm() {
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);

  async function submit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    setSending(true);
    setStatus("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (!res.ok) throw new Error();
      form.reset();
      setStatus("Thanks, your message was sent.");
    } catch {
      setStatus("Could not send. Please email me directly.");
    } finally {
      setSending(false);
    }
  }

  return (
    <section id="contact" className="rounded-2xl bg-soft p-5 md:p-8">
      <h2 className="mb-5 font-display text-3xl font-bold">Hiring? Send me a message</h2>
      <form onSubmit={submit} className="space-y-4 font-semibold">
        <div className="grid gap-4 md:grid-cols-2">
          <label>Your name<input name="name" required maxLength={100} className={field} /></label>
          <label>Work email<input name="email" type="email" required maxLength={200} className={field} /></label>
        </div>
        <label className="block">Message<textarea name="message" required maxLength={3000} rows={5} className={field} /></label>
        <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
        <button disabled={sending} className="h-12 w-full rounded-xl bg-brand px-7 font-bold text-white transition hover:-translate-y-0.5 hover:shadow-lg disabled:opacity-60 md:w-auto">
          {sending ? "Sending..." : "Send message"}
        </button>
        <p aria-live="polite">{status}</p>
      </form>
    </section>
  );
}