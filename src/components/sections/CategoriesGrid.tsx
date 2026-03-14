"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { categories } from "@/components/lib/data";
import { fadeUp, stagger } from "@/components/lib/motionVariants";

export function CategoriesGrid() {
  return (
    <section className="bg-black px-6 py-20 lg:px-10">
      <div className="mx-auto max-w-6xl">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <motion.h3
            variants={fadeUp}
            className="font-heading text-4xl uppercase tracking-[0.1em] text-white"
          >
            Shop by category
          </motion.h3>
        </motion.div>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => (
            <motion.div
              key={category.title}
              whileHover={{ scale: 1.02 }}
              className="group relative overflow-hidden rounded-3xl border border-white/10"
            >
              <div className="relative h-60 w-full">
                <Image
                  src={category.image}
                  alt={category.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="(max-width: 768px) 90vw, (max-width: 1200px) 40vw, 30vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                <div className="absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(139,92,255,0.25),transparent_60%)]" />
                </div>
              </div>
              <div className="absolute inset-0 flex flex-col justify-end p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.4em] text-white/60">
                  {category.subtitle}
                </p>
                <h4 className="mt-2 font-heading text-3xl uppercase tracking-[0.1em] text-white">
                  {category.title}
                </h4>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
