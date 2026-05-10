"use client";

import { useState, type FormEvent } from "react";
import { Reveal } from "@/components/animations/Reveal";

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const text = `Hi Anushka Handicrafts — ${form.name ? `I'm ${form.name}. ` : ""}${form.message || "I would like to enquire."}${form.email ? ` (${form.email})` : ""}`;
    window.location.href = `https://wa.me/919649397700?text=${encodeURIComponent(text)}`;
  };

  return (
    <section id="contact" className="container-x py-[clamp(80px,12vw,160px)]">
      <div className="max-page max-w-[920px] mx-auto">
        <Reveal><div className="eyebrow mb-4">06 / enquire</div></Reveal>
        <Reveal delay={0.08}>
          <h2 className="font-serif font-normal text-[clamp(36px,5.4vw,76px)] leading-[1.04] tracking-[-0.01em] text-ink">
            Tell us what you're sourcing.
          </h2>
        </Reveal>
        <Reveal delay={0.16}>
          <p className="mt-6 mb-12 text-ink-2 text-[18px] max-w-[640px]">
            For corporate gifts share headcount, budget per box and event date. For wholesale, share categories of interest and target volumes. We respond within one working day.
          </p>
        </Reveal>

        <Reveal delay={0.24}>
          <form onSubmit={submit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex flex-col gap-2">
              <label htmlFor="name" className="font-mono text-[11px] tracking-[0.22em] uppercase text-gold">Your name</label>
              <input id="name" type="text" autoComplete="name" required value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} className="bg-transparent border-0 border-b border-line-2 py-3 text-ink text-[17px] outline-none focus:border-gold transition-colors" />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="email" className="font-mono text-[11px] tracking-[0.22em] uppercase text-gold">Email or phone</label>
              <input id="email" type="text" autoComplete="email" required value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} className="bg-transparent border-0 border-b border-line-2 py-3 text-ink text-[17px] outline-none focus:border-gold transition-colors" />
            </div>
            <div className="md:col-span-2 flex flex-col gap-2">
              <label htmlFor="message" className="font-mono text-[11px] tracking-[0.22em] uppercase text-gold">What are you sourcing?</label>
              <textarea id="message" rows={4} placeholder="200 Diwali gift sets, ₹1,500 each, delivered Bombay by 25 Oct…" value={form.message} onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))} className="bg-transparent border-0 border-b border-line-2 py-3 text-ink text-[17px] outline-none resize-y focus:border-gold transition-colors" />
            </div>
            <button type="submit" className="md:col-span-2 mt-3 justify-self-start inline-flex items-center gap-2.5 px-6 py-4 rounded-full bg-emerald text-bg font-mono text-[12px] tracking-[0.22em] uppercase hover:bg-emerald-2 hover:-translate-y-0.5 transition-all">
              Send via WhatsApp
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
