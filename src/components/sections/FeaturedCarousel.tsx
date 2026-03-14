"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { featuredProducts } from "@/components/lib/data";
import { ProductCard } from "@/components/ui/ProductCard";
import { fadeUp, stagger } from "@/components/lib/motionVariants";

export function FeaturedCarousel() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [width, setWidth] = useState(0);

  useEffect(() => {
    if (!containerRef.current) return;
    const updateWidth = () => {
      if (!containerRef.current) return;
      setWidth(
        containerRef.current.scrollWidth - containerRef.current.offsetWidth
      );
    };
    updateWidth();
    window.addEventListener("resize", updateWidth);
    return () => window.removeEventListener("resize", updateWidth);
  }, []);

  return (
    <section className="relative bg-black px-6 py-20 lg:px-10">
      <div className="absolute inset-0 bg-linear-hyper opacity-60" />
      <div className="relative mx-auto max-w-6xl">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="flex items-end justify-between gap-6"
        >
          <motion.div variants={fadeUp}>
            <p className="text-xs font-semibold uppercase tracking-[0.4em] text-white/60">
              Featured Drops
            </p>
            <h2 className="mt-3 font-heading text-4xl uppercase tracking-[0.1em] text-white md:text-5xl">
              Heat for this season
            </h2>
          </motion.div>
          <motion.p
            variants={fadeUp}
            className="max-w-sm text-sm text-white/60"
          >
            Limited-edition silhouettes and performance staples, curated for
            maximum impact.
          </motion.p>
        </motion.div>

        <div
          ref={containerRef}
          className="mt-10 overflow-hidden"
          aria-label="Featured products carousel"
        >
          <motion.div
            drag="x"
            dragConstraints={{ right: 0, left: -width }}
            className="flex gap-6"
            whileTap={{ cursor: "grabbing" }}
          >
            {featuredProducts.map((product) => (
              <div key={product.id} className="min-w-[240px] sm:min-w-[280px]">
                <ProductCard product={product} />
              </div>
            ))}
          </motion.div>
        </div>
        <div className="mt-10 flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-white/50">
          Drag to explore
          <span className="h-[1px] w-10 bg-white/30" />
          360° energy
        </div>
      </div>
    </section>
  );
}
