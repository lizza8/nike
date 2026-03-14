"use client";

import { motion } from "framer-motion";
import { Globe, Recycle, Shield, Zap } from "lucide-react";
import { valueStats } from "@/components/lib/data";
import { fadeUp, stagger } from "@/components/lib/motionVariants";

const values = [
  {
    title: "Future energy",
    description: "Adaptive cushioning engineered to return power with every step.",
    icon: Zap,
  },
  {
    title: "Precision build",
    description: "Premium materials with relentless attention to detail.",
    icon: Shield,
  },
  {
    title: "Global drop",
    description: "Always-on launches, synced across the world.",
    icon: Globe,
  },
  {
    title: "Sustainable edge",
    description: "Recycled and bio-based components across the line.",
    icon: Recycle,
  },
];

export function WhyNike() {
  return (
    <section className="bg-black px-6 py-20 lg:px-10">
      <div className="mx-auto max-w-6xl">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid gap-10 lg:grid-cols-[1.1fr_1fr]"
        >
          <motion.div variants={fadeUp}>
            <p className="text-xs font-semibold uppercase tracking-[0.4em] text-white/60">
              Why Nike Inspired
            </p>
            <h3 className="mt-4 font-heading text-4xl uppercase tracking-[0.1em] text-white md:text-5xl">
              Built for the future of motion
            </h3>
            <p className="mt-4 max-w-lg text-sm text-white/70">
              We fuse performance science with cinematic design language to push
              the limit of what a sneaker experience feels like.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-4">
              {valueStats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-white/10 bg-white/5 p-4"
                >
                  <p className="text-2xl font-semibold text-volt">
                    {stat.value}
                  </p>
                  <p className="mt-2 text-xs uppercase tracking-[0.2em] text-white/60">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
          <motion.div variants={fadeUp} className="grid gap-6">
            {values.map((value) => {
              const Icon = value.icon;
              return (
                <div
                  key={value.title}
                  className="rounded-3xl border border-white/10 bg-gradient-to-b from-white/5 to-black/60 p-6 transition hover:border-volt/40 hover:shadow-[0_0_30px_rgba(206,255,0,0.15)]"
                >
                  <div className="flex items-center gap-4">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/15 bg-white/5 text-volt">
                      <Icon size={22} />
                    </span>
                    <div>
                      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white">
                        {value.title}
                      </p>
                      <p className="mt-2 text-sm text-white/70">
                        {value.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
