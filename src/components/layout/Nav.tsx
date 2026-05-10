"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const links = [
  { href: "#story", label: "Story" },
  { href: "#crafts", label: "Crafts" },
  { href: "#bestsellers", label: "Bestsellers" },
  { href: "#trade", label: "Trade" },
  { href: "#visit", label: "Visit" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background,padding,backdrop-filter] duration-500",
        scrolled
          ? "bg-bg/85 py-2.5 backdrop-blur-md border-b border-line"
          : "py-3.5 bg-transparent"
      )}
    >
      <div className="max-page container-x flex items-center gap-8">
        <a href="#top" className="flex items-center gap-3.5 font-serif">
          <span className="grid place-items-center w-11 h-11 rounded-full border border-gold/40 text-gold font-serif italic text-xl">अ</span>
          <span className="flex flex-col leading-none">
            <span className="text-[20px] tracking-tight text-ink font-medium">Anushka Handicrafts</span>
            <small className="text-[10.5px] tracking-[0.22em] uppercase font-mono text-gold mt-1">since 2015 · jaipur</small>
          </span>
        </a>

        <nav className="ml-auto hidden lg:flex items-center gap-8 font-mono text-[12.5px] tracking-[0.18em] uppercase">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-ink-2 hover:text-gold relative pb-1 transition-colors after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-px after:w-0 after:bg-gold after:transition-[width] after:duration-500 hover:after:w-full">
              {l.label}
            </a>
          ))}
        </nav>

        <a href="#contact" className="hidden md:inline-flex items-center px-5 py-2.5 rounded-full bg-emerald text-bg hover:bg-emerald-2 font-mono text-[12px] tracking-[0.18em] uppercase transition-colors">
          Enquire
        </a>

        <button
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden ml-auto w-10 h-10 grid place-items-center"
        >
          <span className="flex flex-col gap-[5px]">
            <span className={cn("block w-5 h-px bg-ink transition-transform", open && "translate-y-[6px] rotate-45")} />
            <span className={cn("block w-5 h-px bg-ink transition-opacity", open && "opacity-0")} />
            <span className={cn("block w-5 h-px bg-ink transition-transform", open && "-translate-y-[6px] -rotate-45")} />
          </span>
        </button>
      </div>

      {open && (
        <div className="lg:hidden absolute inset-x-0 top-full bg-bg/95 backdrop-blur-xl border-b border-line">
          <nav className="container-x py-6 flex flex-col gap-5 font-mono text-[13px] tracking-[0.18em] uppercase">
            {links.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="text-ink-2 hover:text-gold">
                {l.label}
              </a>
            ))}
            <a href="#contact" onClick={() => setOpen(false)} className="mt-2 inline-flex w-fit px-5 py-2.5 rounded-full bg-emerald text-bg">Enquire</a>
          </nav>
        </div>
      )}
    </header>
  );
}
