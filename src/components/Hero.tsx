"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { Code2, Server, BrainCircuit, GitBranch } from "lucide-react";
import { useState } from "react";
import { heroContent } from "@/data/portfolio";

const VoxelCharacter = dynamic(() => import("./VoxelCharacter"), {
  ssr: false,
  loading: () => null,
});

const cardIcons: Record<string, JSX.Element> = {
  backend: <Server className="w-10 h-10 lg:w-14 lg:h-14 text-pri" />,
  fullstack: <Code2 className="w-10 h-10 lg:w-14 lg:h-14 text-pri" />,
  aiml: <BrainCircuit className="w-10 h-10 lg:w-14 lg:h-14 text-pri" />,
  opensource: <GitBranch className="w-10 h-10 lg:w-14 lg:h-14 text-pri" />,
};

const cards = heroContent.cards.map((card) => ({
  ...card,
  icon: cardIcons[card.id],
}));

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

      {/* Floating Cards */}
      <div className="mt-12 z-20 grid grid-cols-2 sm:flex sm:flex-row gap-4 px-4 perspective-[1000px]">
        {cards.map((card, i) => (
          <FlipCard key={card.id} card={card} idx={i} />
        ))}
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

function FlipCard({ card, idx }: { card: typeof cards[0], idx: number }) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: idx * 0.04, ease: "easeOut" }}
      className="relative h-[160px] w-full sm:h-[184px] sm:w-[132px] lg:h-[220px] lg:w-[154px] xl:h-[246px] xl:w-[178px] cursor-pointer hover-trigger"
      onMouseEnter={() => setIsFlipped(true)}
      onMouseLeave={() => setIsFlipped(false)}
      style={{ perspective: 1000 }}
    >
      <motion.div
        className="w-full h-full relative preserve-3d"
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.45, type: "spring", stiffness: 280, damping: 22 }}
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Front */}
        <div className={`absolute inset-0 backface-hidden ${card.color} rounded-sm overflow-hidden flex flex-col justify-between p-3`} style={{ backfaceVisibility: "hidden" }}>
          <div className="text-[10px] lg:text-[11px] tracking-[0.16em] uppercase text-pri/80 font-semibold">
            {card.title}
          </div>
          <div className="flex h-full items-center justify-center">
            {card.icon}
          </div>
          <div className="flex items-center justify-between text-[9px] lg:text-[10px] text-pri/80 font-medium">
            <span className="flex items-center gap-1">
              <span className="h-1.5 w-1.5 bg-pri/70 rounded-full inline-block"></span>
              <span>{card.code}</span>
            </span>
            <span>CE</span>
          </div>
        </div>

        {/* Back */}
        <div 
          className={`absolute inset-0 backface-hidden bg-pri border-2 border-pri rounded-sm overflow-hidden flex flex-col items-center justify-center p-3 text-sec`}
          style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)", borderColor: "var(--red)" }}
        >
          <div className="text-xs uppercase tracking-widest font-bold mb-3 text-red">{card.title}</div>
          <ul className="text-sm font-medium space-y-1 text-center">
            {card.skills.map((s, idx) => (
              <li key={idx}>{s}</li>
            ))}
          </ul>
        </div>
      </motion.div>
    </motion.div>
  );
}
