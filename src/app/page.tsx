import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import OpenSource from "@/components/OpenSource";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Certifications from "@/components/Certifications";
import Footer from "@/components/Footer";
import { contact, siteMeta } from "@/data/portfolio";

export default function Home() {
  return (
    <main className="min-h-screen bg-pri text-sec selection:bg-red selection:text-white">
      {/* Navbar overlay (Header) */}
      <header className="fixed top-0 left-0 right-0 z-50 mix-blend-difference p-6 flex justify-between items-center pointer-events-none">
        <div className="font-display text-2xl tracking-widest uppercase">{siteMeta.brand}</div>
        <a
          href={contact.resumeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="pointer-events-auto text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full border border-white/60 text-white hover:bg-white hover:text-black transition-colors"
        >
          Resume
        </a>
      </header>

      <Hero />
      <About />
      <Experience />
      <OpenSource />
      <Projects />
      <Skills />
      <Certifications />
      <Footer />
    </main>
  );
}
