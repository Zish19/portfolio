import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-pri text-sec selection:bg-red selection:text-white">
      {/* Navbar overlay (Header) */}
      <header className="fixed top-0 left-0 right-0 z-50 mix-blend-difference p-6 flex justify-between items-center pointer-events-none">
        <div className="font-display text-2xl tracking-widest uppercase">Shivam.</div>
      </header>

      <Hero />
      <About />
      <Experience />
      <Projects />
      <Skills />
      <Footer />
    </main>
  );
}
