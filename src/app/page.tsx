import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Story } from "@/components/sections/Story";
import { Crafts } from "@/components/sections/Crafts";
import { Bestsellers } from "@/components/sections/Bestsellers";
import { Trade } from "@/components/sections/Trade";
import { Visit } from "@/components/sections/Visit";
import { Contact } from "@/components/sections/Contact";
import { MarbleDustBackground } from "@/components/three/MarbleDustBackground";

export default function Home() {
  return (
    <>
      <MarbleDustBackground />
      <Nav />
      <main className="relative z-[2]">
        <Hero />
        <Story />
        <Crafts />
        <Bestsellers />
        <Trade />
        <Visit />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
