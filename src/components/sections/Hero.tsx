"use client";

import { motion } from "motion/react";
import { Counter } from "@/components/animations/Counter";

export function Hero() {
  return (
    <section id="top" className="relative min-h-[100svh] flex items-center container-x pt-32 pb-20 overflow-hidden">
      <div className="max-page relative z-10 w-full max-w-[1180px]">
        <motion.div
          className="eyebrow mb-9"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="pulse-dot" />
          Janta Market · Jaipur · since 2015
        </motion.div>

        <h1 className="font-serif font-normal text-ink leading-[0.94] tracking-[-0.02em] text-[clamp(50px,10.5vw,160px)]">
          {[
            ["A house of"],
            ["five ", "crafts."],
            ["One ", "city."],
          ].map((line, li) => (
            <span key={li} className="block overflow-hidden">
              <motion.span
                className="inline-block"
                initial={{ y: "110%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.2 + li * 0.12 }}
              >
                {line.map((seg, si) =>
                  si === 1 ? (
                    <em key={si} className="italic font-light text-gold">{seg}</em>
                  ) : (
                    <span key={si}>{seg}</span>
                  )
                )}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          className="mt-9 max-w-[600px] text-ink-2 text-[19px] leading-relaxed"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.7 }}
        >
          Marble, wood, metal, textile and paper — Jaipur is the only place in the country where five mature handicraft traditions meet. We work in all five, from a single shop in Jai Niwas Garden, Janta Market.
        </motion.p>

        <motion.div
          className="mt-10 flex gap-3.5 flex-wrap"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.85 }}
        >
          <a href="#crafts" className="inline-flex items-center gap-2.5 px-6 py-4 rounded-full bg-gold text-[#0c2018] font-mono text-[12px] tracking-[0.22em] uppercase hover:bg-gold-2 hover:-translate-y-0.5 transition-all">
            See the crafts
            <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
              <path d="M5 12h14M13 5l7 7-7 7" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
          <a href="https://wa.me/919649397700" target="_blank" rel="noopener" className="inline-flex items-center gap-2.5 px-6 py-4 rounded-full border border-line-2 text-ink hover:border-gold hover:bg-[rgba(212,169,88,0.08)] font-mono text-[12px] tracking-[0.22em] uppercase transition-colors">
            WhatsApp the showroom
          </a>
        </motion.div>

        <motion.div
          className="mt-20 grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-[720px] border-t border-line pt-8"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 1.0 }}
        >
          {[
            { n: 5, l: "craft families" },
            { n: 1200, l: "active SKUs" },
            { n: 11, l: "years on Janta Market" },
          ].map((m) => (
            <div key={m.l} className="flex flex-col gap-1.5">
              <Counter to={m.n} className="font-serif text-[clamp(36px,4vw,56px)] font-normal text-ink tracking-[-0.02em]" />
              <span className="font-mono text-[11.5px] tracking-[0.22em] uppercase text-gold">{m.l}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
