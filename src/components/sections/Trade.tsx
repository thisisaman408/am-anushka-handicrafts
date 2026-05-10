"use client";

import { Reveal } from "@/components/animations/Reveal";

const trades = [
  { num: "01", title: "Corporate gifting", body: "Diwali, year-end, employee onboarding. We design mixed-material gift sets in your budget (₹500 to ₹5,000 per box) and ship across India. Logo-engraving on brass and sheesham included from 50 pieces." },
  { num: "02", title: "Wedding return-gifts", body: "Sangeet, mehendi, reception. Mixed marble + textile + brass sets in handmade-paper boxes, pre-packed and tagged. Lead time 3 weeks." },
  { num: "03", title: "Hotel & retail wholesale", body: "Boutique hotels, design stores, museum gift shops. We work on net-30 and net-60 terms with vetted buyers, and can dropship to retail partners." },
  { num: "04", title: "Export houses", body: "We've been wholesale-only with two export houses since 2018 (Bombay and Bangalore). New partnerships welcomed with FOB Mundra terms." },
];

export function Trade() {
  return (
    <section id="trade" className="container-x py-[clamp(80px,12vw,160px)]">
      <div className="max-page">
        <div className="mb-16">
          <Reveal><div className="eyebrow mb-4">04 / for trade</div></Reveal>
          <Reveal delay={0.08}>
            <h2 className="font-serif font-normal text-[clamp(36px,5.4vw,76px)] leading-[1.04] tracking-[-0.01em] text-ink">
              We supply gifts, weddings &amp; hotels.<br />
              <em className="italic text-gold">Direct from the showroom.</em>
            </h2>
          </Reveal>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {trades.map((t, i) => (
            <Reveal key={t.num} variant={i % 2 === 0 ? "slideRight" : "slideLeft"}>
              <div className="border border-line p-12 hover:border-gold hover:-translate-y-1 transition-all duration-500 bg-bg/60 backdrop-blur-sm">
                <div className="font-mono text-[12px] tracking-[0.32em] text-gold mb-6">{t.num}</div>
                <h3 className="font-serif font-medium text-[32px] text-ink mb-4">{t.title}</h3>
                <p className="text-ink-2 text-[15.5px] leading-relaxed">{t.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
