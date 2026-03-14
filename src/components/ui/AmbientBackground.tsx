"use client";

import { motion } from "framer-motion";

export function AmbientBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <motion.div
        className="absolute -top-24 left-[-10%] h-72 w-72 rounded-full bg-volt/30 blur-[120px]"
        animate={{ x: [0, 60, -20], y: [0, 40, -30] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-1/3 right-[-10%] h-80 w-80 rounded-full bg-sport/25 blur-[140px]"
        animate={{ x: [0, -50, 20], y: [0, -40, 30] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-[-20%] left-1/3 h-96 w-96 rounded-full bg-electric/30 blur-[180px]"
        animate={{ x: [0, 40, -30], y: [0, -60, 20] }}
        transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-10 right-1/4 h-72 w-72 rounded-full bg-aqua/25 blur-[140px]"
        animate={{ x: [0, -30, 50], y: [0, 20, -40] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}
