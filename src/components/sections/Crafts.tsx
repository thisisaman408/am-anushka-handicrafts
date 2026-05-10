"use client";

import { Reveal } from "@/components/animations/Reveal";

const crafts = [
  {
    num: "i",
    name: "Marble",
    region: "Makrana, Jaipur",
    body: "Hand-carved Ganesha and Lakshmi figurines, marble lanterns, inlay platters, decorative bowls. Makrana white and pink Onyx, finished with hand-painted edges.",
  },
  {
    num: "ii",
    name: "Wood",
    region: "Saharanpur, UP",
    body: "Sheesham photo albums, jewellery boxes, carved gift sets, table linen-and-wood combos. Source partners we've worked with for ten years.",
  },
  {
    num: "iii",
    name: "Metal",
    region: "Moradabad, UP",
    body: "Brass and copper gift items, pooja thalis, decorative diyas, EPNS silverware on commission. Logo-engraved corporate gifts in 50+ piece runs.",
  },
  {
    num: "iv",
    name: "Textile",
    region: "Sanganer & Bagru, RJ",
    body: "Hand-block-printed quilts, kitchen linen, cushion covers, curtains, pouf covers, table linen. Natural-dye options available for export buyers.",
  },
  {
    num: "v",
    name: "Paper",
    region: "Sanganer, RJ",
    body: "Handmade paper boxes, gift wrap, festive packaging — pairs naturally with our wood, metal and textile lines for full corporate gift sets.",
  },
];

export function Crafts() {
  return (
    <section id="crafts" className="container-x py-[clamp(80px,12vw,160px)]">
      <div className="max-page">
        <div className="mb-16 max-w-[980px]">
          <Reveal><div className="eyebrow mb-4">02 / the crafts</div></Reveal>
          <Reveal delay={0.08}>
            <h2 className="font-serif font-normal text-[clamp(36px,5.4vw,76px)] leading-[1.04] tracking-[-0.01em] text-ink">
              Five materials. <em className="italic text-gold">Five sourcing relationships.</em>
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-6 text-ink-2 text-[17px] max-w-[640px]">
              We make in five categories because Jaipur sits at the centre of the supply chain for all five. Mix and match across categories — the best gift sets we send out have a marble, a wood and a textile in the same box.
            </p>
          </Reveal>
        </div>

        <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-y border-line gap-px bg-line list-none">
          {crafts.map((c, i) => (
            <Reveal key={c.name} delay={(i % 3) * 0.06}>
              <li className="bg-bg p-12 h-full transition-colors duration-500 hover:bg-bg-2">
                <div className="font-serif italic text-[26px] text-gold mb-3">{c.num}</div>
                <h3 className="font-serif font-medium text-[32px] text-ink mb-1">{c.name}</h3>
                <div className="font-mono text-[11px] tracking-[0.22em] uppercase text-gold mb-5">{c.region}</div>
                <p className="text-ink-2 text-[15.5px] leading-relaxed">{c.body}</p>
              </li>
            </Reveal>
          ))}
          <Reveal delay={0.18}>
            <li className="p-12 h-full" style={{ background: "linear-gradient(160deg, var(--color-gold), var(--color-gold-2))", color: "var(--color-bg)" }}>
              <div className="font-serif italic text-[26px] mb-3" style={{ color: "var(--color-bg)" }}>+</div>
              <h3 className="font-serif font-medium text-[32px] mb-3" style={{ color: "var(--color-bg)" }}>Mixed gift sets</h3>
              <p className="text-[15.5px] leading-relaxed" style={{ color: "rgba(12, 32, 24, 0.85)" }}>A marble Ganesha, a sheesham photo album, a Sanganer block-printed pouch — all in one handmade-paper box. The format that has won us most of our corporate buyers.</p>
            </li>
          </Reveal>
        </ol>
      </div>
    </section>
  );
}
