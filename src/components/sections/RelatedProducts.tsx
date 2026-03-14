"use client";

import { motion } from "framer-motion";
import { products } from "@/components/lib/data";
import { ProductCard } from "@/components/ui/ProductCard";

export function RelatedProducts() {
  const related = products.slice(0, 6);

  return (
    <section className="bg-black px-6 py-20 lg:px-10">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.4em] text-white/60">
              Related picks
            </p>
            <h3 className="mt-3 font-heading text-4xl uppercase tracking-[0.1em] text-white">
              You might also like
            </h3>
          </div>
        </div>
        <motion.div
          className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          {related.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
