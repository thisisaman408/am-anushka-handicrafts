"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Reveal } from "@/components/animations/Reveal";

// Real product photographs from Anushka Handicrafts' IndiaMart catalog
const images = [
  { src: "https://5.imimg.com/data5/MI/CS/GLADMIN-18586076/marble-crafts-ahhmc-008-500x500.png", pos: "top-0 left-0 w-[68%] h-[58%]", z: "z-20" },
  { src: "https://5.imimg.com/data5/UD/NL/GLADMIN-18586076/wooden-crafts-ahhwc-027-500x500.png", pos: "bottom-0 right-0 w-[58%] h-[52%]", z: "z-10" },
  { src: "https://5.imimg.com/data5/FO/DF/GLADMIN-18586076/metal-crafts-ahmc-029-500x500.png", pos: "bottom-[20%] left-[28%] w-[36%] h-[28%]", z: "z-30" },
];

export function Story() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y1 = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const y2 = useTransform(scrollYProgress, [0, 1], [-30, 50]);
  const y3 = useTransform(scrollYProgress, [0, 1], [-12, 28]);
  const ys = [y1, y2, y3];

  return (
    <section id="story" ref={ref} className="container-x py-[clamp(80px,12vw,160px)]">
      <div className="max-page grid gap-20 lg:grid-cols-[1fr_1.05fr] items-start">
        <div>
          <Reveal><div className="eyebrow mb-4">01 / story</div></Reveal>
          <Reveal delay={0.08}>
            <h2 className="font-serif font-normal text-[clamp(36px,5.4vw,76px)] leading-[1.04] tracking-[-0.01em] text-ink">
              A small Jaipur house. <em className="italic text-gold">Five materials.</em>
            </h2>
          </Reveal>
          <Reveal delay={0.18}>
            <p className="font-serif italic text-[clamp(20px,1.7vw,26px)] mt-9 leading-snug text-ink mb-7">
              Anushka Handicrafts opened in 2015. Parag Ladiwala had spent ten years sourcing handicrafts for export houses in Bombay before he came home and decided he&rsquo;d rather make them himself.
            </p>
          </Reveal>
          <Reveal delay={0.24}>
            <p className="text-ink-2 mb-4 max-w-[480px]">
              Today the workshop sits at 31, Jai Niwas Garden, on the edge of Janta Market. Twelve people. Five craft lines. One philosophy: nothing leaves the showroom that the maker would not put in their own home.
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <p className="text-ink-2 max-w-[480px]">
              Marble from Makrana. Sheesham from Saharanpur. Brass from Moradabad. Block-print textiles from Sanganer. We don&rsquo;t pretend to grow the materials — we work with the people who do, and we treat every piece like it&rsquo;s going somewhere it&rsquo;ll be loved.
            </p>
          </Reveal>
          <Reveal delay={0.36}>
            <a href="#crafts" className="inline-flex items-center gap-2.5 mt-5 font-mono text-[12px] tracking-[0.22em] uppercase text-gold border-b border-line-2 pb-1 hover:text-ink hover:border-gold-2 transition-colors group">
              See the five crafts <span className="transition-transform group-hover:translate-x-1.5">→</span>
            </a>
          </Reveal>
        </div>

        <figure className="relative aspect-[4/5]">
          {images.map((img, i) => (
            <motion.div
              key={img.src}
              className={`absolute rounded overflow-hidden ${img.pos} ${img.z}`}
              style={{
                y: ys[i],
                boxShadow: "0 30px 80px rgba(0, 0, 0, 0.4), 0 0 0 1px rgba(212, 169, 88, 0.18)",
              }}
            >
              <img
                src={img.src}
                alt=""
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover"
                style={{ filter: "contrast(1.05) saturate(1.05) brightness(1.0)" }}
              />
            </motion.div>
          ))}
          <figcaption className="absolute -bottom-9 left-0 font-mono text-[11px] tracking-[0.18em] uppercase text-gold">
            From the catalogue · Janta Market, Jaipur
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
