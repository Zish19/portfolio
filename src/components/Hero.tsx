"use client";

import { motion } from "framer-motion";
import { Code2, Server, BrainCircuit, GitBranch } from "lucide-react";
import { useState, useEffect } from "react";
import VoxelCharacter from "./VoxelCharacter";

const cards = [
  {
    title: "Backend",
    color: "bg-red",
    icon: <Server className="w-10 h-10 lg:w-14 lg:h-14 text-pri" />,
    code: "SHIV-01",
    skills: ["Node.js", "FastAPI", "PostgreSQL", "AWS"]
  },
  {
    title: "Full Stack",
    color: "bg-cream",
    icon: <Code2 className="w-10 h-10 lg:w-14 lg:h-14 text-pri" />,
    code: "SHIV-02",
    skills: ["React", "Next.js", "TypeScript", "Tailwind"]
  },
  {
    title: "AI / ML",
    color: "bg-blue",
    icon: <BrainCircuit className="w-10 h-10 lg:w-14 lg:h-14 text-pri" />,
    code: "SHIV-03",
    skills: ["PyTorch", "LLMs", "LangChain", "Python"]
  },
  {
    title: "Open Source",
    color: "bg-teal",
    icon: <GitBranch className="w-10 h-10 lg:w-14 lg:h-14 text-pri" />,
    code: "SHIV-04",
    skills: ["Git", "C++", "Systems", "Security"]
  },
];

// Particle effect background
function Particles() {
  const [particles, setParticles] = useState<{id: number, x: number, y: number, size: number, duration: number}[]>([]);

  useEffect(() => {
    const arr = Array.from({ length: 50 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 4 + 1,
      duration: Math.random() * 10 + 5
    }));
    setParticles(arr);
  }, []);

  return (
    <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none opacity-30">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-white mix-blend-overlay"
          style={{ width: p.size, height: p.size, left: `${p.x}%`, top: `${p.y}%` }}
          animate={{
            y: ["0%", "-100%"],
            opacity: [0, 1, 0]
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            ease: "linear",
            delay: Math.random() * 5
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
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="font-sans font-semibold tracking-tight leading-[1] text-balance flex flex-col mix-blend-difference"
        >
          <span className="text-[clamp(30px,5vw,80px)] block text-white">I build the future</span>
          <span className="text-[clamp(35px,7vw,120px)] block font-display font-normal uppercase mt-[-10px] text-red">
            of software systems
          </span>
        </motion.h1>
      </div>

      {/* Floating Cards */}
      <div className="mt-12 z-20 grid grid-cols-2 sm:flex sm:flex-row gap-4 px-4 perspective-[1000px]">
        {cards.map((card, i) => (
          <FlipCard key={i} card={card} idx={i} />
        ))}
      </div>

      {/* Background Glow Elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] max-w-[800px] max-h-[800px] bg-red/5 rounded-full blur-[120px] -z-10 pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-[40vw] h-[40vw] max-w-[400px] max-h-[400px] bg-teal/10 rounded-full blur-[100px] -z-10 pointer-events-none" />
    </section>
  );
}

function FlipCard({ card, idx }: { card: typeof cards[0], idx: number }) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.2 + idx * 0.1, ease: "easeOut" }}
      className="relative h-[160px] w-full sm:h-[184px] sm:w-[132px] lg:h-[220px] lg:w-[154px] xl:h-[246px] xl:w-[178px] cursor-pointer hover-trigger"
      onMouseEnter={() => setIsFlipped(true)}
      onMouseLeave={() => setIsFlipped(false)}
      style={{ perspective: 1000 }}
    >
      <motion.div
        className="w-full h-full relative preserve-3d"
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.6, type: "spring", stiffness: 260, damping: 20 }}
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
