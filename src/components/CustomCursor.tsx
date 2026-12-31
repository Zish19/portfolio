"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const x = useSpring(cursorX, { stiffness: 800, damping: 35, mass: 0.5 });
  const y = useSpring(cursorY, { stiffness: 800, damping: 35, mass: 0.5 });

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!mq.matches) return;
    setEnabled(true);

    const updateMousePosition = (e: MouseEvent) => {
      cursorX.set(e.clientX - 16);
      cursorY.set(e.clientY - 16);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const hovering = Boolean(
        target.tagName.toLowerCase() === "a" ||
          target.tagName.toLowerCase() === "button" ||
          target.closest("a") ||
          target.closest("button") ||
          target.closest(".hover-trigger")
      );
      setIsHovering((prev) => (prev === hovering ? prev : hovering));
    };

    window.addEventListener("mousemove", updateMousePosition, { passive: true });
    window.addEventListener("mouseover", handleMouseOver, { passive: true });

    return () => {
      window.removeEventListener("mousemove", updateMousePosition);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, [cursorX, cursorY]);

  if (!enabled) return null;

  return (
    <motion.div
      className="fixed top-0 left-0 w-8 h-8 pointer-events-none z-[9999] mix-blend-difference"
      style={{ x, y }}
      animate={{ scale: isHovering ? 2 : 1 }}
      transition={{ type: "spring", stiffness: 500, damping: 30 }}
    >
      {/* Pixelated Cursor Shape */}
      <div 
        className="w-full h-full bg-white"
        style={{
          clipPath: "polygon(0 0, 100% 0, 100% 10%, 90% 10%, 90% 20%, 80% 20%, 80% 30%, 70% 30%, 70% 40%, 60% 40%, 60% 50%, 50% 50%, 50% 60%, 40% 60%, 40% 70%, 30% 70%, 30% 80%, 20% 80%, 20% 90%, 10% 90%, 10% 100%, 0 100%)",
          imageRendering: "pixelated"
        }}
      />
    </motion.div>
  );
}
