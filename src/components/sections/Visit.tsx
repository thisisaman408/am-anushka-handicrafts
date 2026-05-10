import { Reveal } from "@/components/animations/Reveal";
import { SITE } from "@/lib/utils";

export function Visit() {
  return (
    <section id="visit" className="container-x py-[clamp(80px,12vw,160px)]">
      <div className="max-page grid gap-20 lg:grid-cols-[1.2fr_1fr] items-start">
        <div>
          <Reveal><div className="eyebrow mb-4">05 / visit jaipur</div></Reveal>
          <Reveal delay={0.08}>
            <h2 className="font-serif font-normal text-[clamp(36px,5.4vw,76px)] leading-[1.04] tracking-[-0.01em] text-ink">
              Come to <em className="italic text-gold">Janta Market.</em> Walk the showroom.
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-6 text-ink-2 max-w-[520px]">
              We're inside the old Jai Niwas Garden, on the city-palace side of Janta Market. Designers, hotel buyers and curious collectors are welcome by appointment, six days a week.
            </p>
          </Reveal>
          <Reveal delay={0.24}>
            <ul className="mt-9 grid gap-5 list-none">
              {[
                ["Showroom", "31, Jai Niwas Garden, Janta Market, Jaipur 302002"],
                ["Hours", "Mon–Sat, 11:00 to 19:30 IST"],
                ["Direct line", <a key="p" href={`tel:${SITE.phoneHref}`} className="hover:text-gold">{SITE.phone}</a>],
                ["WhatsApp", <a key="w" href={SITE.whatsapp} target="_blank" rel="noopener" className="hover:text-gold">{SITE.phone}</a>],
                ["Email", <a key="e" href={`mailto:${SITE.email}`} className="hover:text-gold">{SITE.email}</a>],
              ].map(([k, v], i) => (
                <li key={i} className="grid grid-cols-1 sm:grid-cols-[130px_1fr] gap-4 border-t border-line pt-4 text-[15.5px] text-ink-2">
                  <strong className="font-mono text-[11px] tracking-[0.24em] uppercase text-gold font-normal">{k}</strong>
                  <span>{v}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal variant="scaleIn">
          <aside
            className="border border-line-2 p-12 rounded-md relative bg-bg-2/60 backdrop-blur-sm"
          >
            <div className="font-serif italic text-gold text-lg text-center border border-gold/30 rounded-full w-[130px] h-[130px] grid place-items-center mb-8 -rotate-[8deg]">
              जयपुर<br />2015
            </div>
            <p className="font-serif italic text-[24px] text-ink leading-snug mb-4">
              &ldquo;Five crafts under one roof is not the goal. The goal is that each one feels like the only one we make.&rdquo;
            </p>
            <p className="font-mono text-[11px] tracking-[0.22em] uppercase text-gold">— {SITE.founder}, founder</p>
          </aside>
        </Reveal>
      </div>
    </section>
  );
}
