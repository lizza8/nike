"use client";

import { motion } from "framer-motion";
import { iconicStyles } from "@/components/lib/data";

export function IconicMarquee() {
  const items = [...iconicStyles, ...iconicStyles];

  return (
    <section className="overflow-hidden bg-black py-16">
      <div className="relative">
        <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-black to-transparent" />
        <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-black to-transparent" />
        <motion.div
          className="flex gap-10 whitespace-nowrap"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 20, ease: "linear", repeat: Infinity }}
        >
          {items.map((item, index) => (
            <span
              key={`${item}-${index}`}
              className="font-heading text-4xl uppercase tracking-[0.3em] text-white/70 md:text-5xl"
            >
              {item}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
