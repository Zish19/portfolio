"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { heroContent } from "@/data/portfolio";

const VoxelCharacter = dynamic(() => import("./VoxelCharacter"), {
  ssr: false,
  loading: () => null,
});

// Deterministic CSS-animated particles (no hydration mismatch or JS loops)
const PARTICLES = Array.from({ length: 24 }, (_, i) => ({
  id: i,
  x: (i * 37 + 13) % 100,
  y: (i * 53 + 17) % 100,
  size: (i % 4) + 1.5,
  duration: 8 + (i % 7) * 1.4,
  delay: -(i * 0.7),
}));

function Particles() {
  return (
    <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none opacity-25">
      {PARTICLES.map((p) => (
        <div
          key={p.id}
          className="absolute rounded-full bg-white particle-dot"
          style={{
            width: p.size,
            height: p.size,
            left: `${p.x}%`,
            top: `${p.y}%`,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
          }}
        />
      ))}
    </div>
  );
}

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-20 pb-10 overflow-hidden">
      <Particles />
      <VoxelCharacter />

      {/* Title */}
      <div className="w-full max-w-7xl mx-auto px-6 z-10 text-center flex flex-col items-center pointer-events-none">
        <motion.h1
          initial={{ y: 18 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="font-sans font-semibold tracking-tight leading-[1] text-balance flex flex-col mix-blend-difference"
        >
          <span className="text-[clamp(30px,5vw,80px)] block text-white">{heroContent.headlineTop}</span>{" "}
          <span className="text-[clamp(35px,7vw,120px)] block font-display font-normal uppercase mt-[-10px] text-red">
            {heroContent.headlineBottom}
          </span>
        </motion.h1>
      </div>

      {/* Background Glow Elements (radial gradients avoid heavy CSS blur filters) */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] max-w-[800px] max-h-[800px] rounded-full -z-10 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(216,106,96,0.08) 0%, rgba(216,106,96,0) 70%)",
        }}
      />
      <div
        className="absolute top-1/3 right-1/4 w-[40vw] h-[40vw] max-w-[400px] max-h-[400px] rounded-full -z-10 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(58,159,167,0.14) 0%, rgba(58,159,167,0) 70%)",
        }}
      />
    </section>
  );
}
