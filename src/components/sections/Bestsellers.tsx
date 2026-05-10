"use client";

import Image from "next/image";
import { Reveal } from "@/components/animations/Reveal";

interface Product {
  name: string;
  desc: string;
  img: string;
  meta: [string, string, string];
  category: string;
}

// Real product photographs from Anushka Handicrafts' IndiaMart catalog
const products: Product[] = [
  {
    name: "Makrana Marble Figurine",
    desc: "Hand-carved Makrana white marble figurine — Ganesha or Lakshmi profile. Comes with engraved wooden plinth and gift packaging.",
    img: "https://5.imimg.com/data5/MI/CS/GLADMIN-18586076/marble-crafts-ahhmc-008-500x500.png",
    meta: ["Makrana white marble", "6 / 8 / 12 inch", "from ₹1,800"],
    category: "marble",
  },
  {
    name: "Marble Inlay Ornament",
    desc: "Round marble ornament with brass-wire inlay floral pattern. Used as serving accent or shelf display piece.",
    img: "https://5.imimg.com/data5/SD/ME/GLADMIN-18586076/marble-crafts-ahhmc-006-500x500.png",
    meta: ["white marble + brass", "10 / 14 inch", "from ₹2,400"],
    category: "marble",
  },
  {
    name: "Sheesham Photo Album",
    desc: "Hand-bound photo album with sheesham wood cover, brass corner caps, 30 archival pages. Personalisation included.",
    img: "https://5.imimg.com/data5/UX/JW/GLADMIN-18586076/wooden-crafts-ahhwc-005-500x500.png",
    meta: ["sheesham + brass", "A5 / A4", "from ₹950"],
    category: "wood",
  },
  {
    name: "Carved Jewellery Box",
    desc: "Sheesham wood jewellery box with hand-carved peacock motif lid and velvet-lined drawers.",
    img: "https://5.imimg.com/data5/HV/PS/GLADMIN-18586076/wooden-crafts-ahhwc-006-500x500.png",
    meta: ["sheesham + velvet", "3 sizes", "from ₹1,200"],
    category: "wood",
  },
  {
    name: "Wooden Gift Set",
    desc: "Hand-carved sheesham gift set — combine boxes, photo frames, and small decor pieces in custom packaging.",
    img: "https://5.imimg.com/data5/UD/NL/GLADMIN-18586076/wooden-crafts-ahhwc-027-500x500.png",
    meta: ["sheesham", "3-piece set", "from ₹1,500"],
    category: "wood",
  },
  {
    name: "Wooden Decor Pair",
    desc: "Pair of hand-carved decorative pieces — pairs naturally with our marble and metal lines for full gift sets.",
    img: "https://5.imimg.com/data5/LF/QE/GLADMIN-18586076/wooden-crafts-ahhwc-025-500x500.png",
    meta: ["sheesham", "pair", "from ₹1,100"],
    category: "wood",
  },
  {
    name: "Brass Pooja Thali Set",
    desc: "Six-piece brass pooja set: thali, diya, bell, agarbatti stand, kalash, hand-finished and antique-polished.",
    img: "https://5.imimg.com/data5/FO/DF/GLADMIN-18586076/metal-crafts-ahmc-029-500x500.png",
    meta: ["solid brass", "6-piece set", "from ₹1,400"],
    category: "metal",
  },
  {
    name: "Engraved Corporate Diya",
    desc: "Brass diyas with company logo engraved on the rim. Diwali-favourite. Min order 50 pieces.",
    img: "https://5.imimg.com/data5/KL/BM/GLADMIN-18586076/metal-crafts-ahmc-013-500x500.png",
    meta: ["brass · MOQ 50", "5 designs", "from ₹240"],
    category: "metal",
  },
  {
    name: "Festive Gift Box",
    desc: "Handmade-paper gift box assortment — marble Ganesha + brass diya + wood photo album + sweet box.",
    img: "https://5.imimg.com/data5/MI/CS/GLADMIN-18586076/marble-crafts-ahhmc-008-500x500.png",
    meta: ["mixed materials", "Diwali / wedding", "from ₹1,650"],
    category: "gift sets",
  },
];

function ProductCard({ p, i }: { p: Product; i: number }) {
  return (
    <Reveal delay={(i % 3) * 0.07}>
      <article className="group flex flex-col cursor-pointer">
        <div className="relative aspect-[4/5] overflow-hidden rounded mb-5 bg-bg-2">
          <Image
            src={p.img}
            alt={p.name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1100px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
            style={{ filter: "contrast(1.05) saturate(1.05) brightness(1.0)" }}
          />
          <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-bg/90 backdrop-blur text-[10px] font-mono uppercase tracking-[0.18em] text-gold">{p.category}</div>
        </div>
        <h3 className="font-serif font-medium text-[26px] text-ink mb-2">{p.name}</h3>
        <p className="text-ink-2 text-[14.5px] leading-relaxed mb-4">{p.desc}</p>
        <div className="flex flex-wrap gap-x-4 gap-y-2 font-mono text-[11px] tracking-[0.16em] uppercase text-ink-3 border-t border-line pt-3.5">
          <span>{p.meta[0]}</span>
          <span>{p.meta[1]}</span>
          <span className="text-gold">{p.meta[2]}</span>
        </div>
      </article>
    </Reveal>
  );
}

export function Bestsellers() {
  return (
    <section id="bestsellers" className="container-x py-[clamp(80px,12vw,160px)]">
      <div className="max-page">
        <div className="mb-16 max-w-[980px]">
          <Reveal><div className="eyebrow mb-4">03 / bestsellers</div></Reveal>
          <Reveal delay={0.08}>
            <h2 className="font-serif font-normal text-[clamp(36px,5.4vw,76px)] leading-[1.04] tracking-[-0.01em] text-ink">
              The pieces that sell <em className="italic text-gold">again and again.</em>
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-6 text-ink-2 text-[17px] max-w-[640px]">
              A working selection from across the five craft lines. The full catalogue runs to about 1,200 SKUs — ask for the PDF.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {products.map((p, i) => (
            <ProductCard key={p.name} p={p} i={i} />
          ))}
        </div>

        <Reveal delay={0.2}>
          <div className="mt-16 flex flex-wrap gap-3">
            <a
              href="https://wa.me/919649397700?text=Hi%20Anushka%20Handicrafts%20%E2%80%94%20please%20send%20the%20full%20catalogue%20PDF.%20Thanks."
              target="_blank"
              rel="noopener"
              className="inline-flex items-center gap-2.5 px-6 py-4 rounded-full bg-gold text-[#0c2018] font-mono text-[12px] tracking-[0.22em] uppercase hover:bg-gold-2 hover:-translate-y-0.5 transition-all"
            >
              Get the catalogue PDF on WhatsApp
            </a>
            <a href="#contact" className="inline-flex items-center gap-2.5 px-6 py-4 rounded-full border border-line-2 text-ink hover:border-gold hover:bg-[rgba(212,169,88,0.08)] font-mono text-[12px] tracking-[0.22em] uppercase transition-colors">
              Or write to us
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
