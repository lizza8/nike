"use client";

import { useEffect } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function CursorGlow() {
  const x = useMotionValue(-200);
  const y = useMotionValue(-200);
  const springX = useSpring(x, { stiffness: 120, damping: 18, mass: 0.3 });
  const springY = useSpring(y, { stiffness: 120, damping: 18, mass: 0.3 });

  useEffect(() => {
    const handleMove = (event: MouseEvent) => {
      x.set(event.clientX - 120);
      y.set(event.clientY - 120);
    };
    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, [x, y]);

  return (
    <motion.div
      className="pointer-events-none fixed z-40 h-60 w-60 rounded-full bg-volt/20 blur-[80px]"
      style={{ x: springX, y: springY }}
      aria-hidden="true"
    />
  );
}
