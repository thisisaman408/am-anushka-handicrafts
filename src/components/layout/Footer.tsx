import { SITE } from "@/lib/utils";

export function Footer() {
  return (
    <footer className="border-t border-line mt-12 pt-20 pb-8 container-x">
      <div className="max-page grid gap-16 md:grid-cols-[1fr_1.5fr] items-start">
        <div className="flex items-center gap-3.5 font-serif">
          <span className="grid place-items-center w-11 h-11 rounded-full border border-gold/40 text-gold font-serif italic text-xl">अ</span>
          <div>
            <strong className="block font-medium text-[22px] text-ink">{SITE.name}</strong>
            <small className="text-gold text-sm">{SITE.tagline}</small>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          <div>
            <h5 className="font-mono text-[11px] tracking-[0.22em] uppercase text-gold mb-3.5">Showroom</h5>
            <p className="text-ink-2 text-[14.5px] leading-7">
              31, Jai Niwas Garden<br />
              Janta Market, Jaipur<br />
              Rajasthan 302002 · India
            </p>
          </div>
          <div>
            <h5 className="font-mono text-[11px] tracking-[0.22em] uppercase text-gold mb-3.5">Reach us</h5>
            <p className="text-ink-2 text-[14.5px] leading-7">
              <a href={`tel:${SITE.phoneHref}`} className="hover:text-gold">{SITE.phone}</a><br />
              <a href={SITE.whatsapp} className="hover:text-gold" target="_blank" rel="noopener">WhatsApp</a><br />
              <a href={`mailto:${SITE.email}`} className="hover:text-gold">{SITE.email}</a>
            </p>
          </div>
          <div>
            <h5 className="font-mono text-[11px] tracking-[0.22em] uppercase text-gold mb-3.5">Follow</h5>
            <p className="text-ink-2 text-[14.5px] leading-7">
              <a href={SITE.ig} className="hover:text-gold" target="_blank" rel="noopener">Instagram</a><br />
              <a href={SITE.fb} className="hover:text-gold" target="_blank" rel="noopener">Facebook</a><br />
              <a href={SITE.indiamart} className="hover:text-gold" target="_blank" rel="noopener">IndiaMart</a>
            </p>
          </div>
        </div>
      </div>
      <div className="max-page mt-12 pt-6 border-t border-line flex flex-wrap gap-3 justify-between font-mono text-[11px] tracking-[0.18em] uppercase text-gold">
        <span>© Anushka Handicrafts · Jaipur · since 2015</span>
        <span>Site by AM Web Studio</span>
      </div>
    </footer>
  );
}
