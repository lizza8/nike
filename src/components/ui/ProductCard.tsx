"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import type { Product } from "@/components/lib/data";

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      className="group relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-white/5 to-black/80 p-4 shadow-soft"
    >
      <div className="pointer-events-none absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(0,230,255,0.25),transparent_55%)]" />
      </div>
      <Link href={`/products/${product.slug}`} className="block">
        <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-110"
            sizes="(max-width: 768px) 80vw, (max-width: 1200px) 40vw, 25vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        </div>
        <div className="mt-4 flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-white">{product.name}</p>
            <p className="mt-1 text-xs uppercase tracking-[0.2em] text-white/50">
              {product.category}
            </p>
          </div>
          <p className="text-sm font-semibold text-volt">${product.price}</p>
        </div>
      </Link>
      <button
        className="absolute right-4 top-4 rounded-full border border-white/20 bg-black/40 p-2 text-white/80 transition hover:text-volt"
        aria-label="Add to favorites"
      >
        <Heart size={16} />
      </button>
      <div className="mt-3 flex flex-wrap gap-2">
        {product.badges?.map((badge) => (
          <span
            key={badge}
            className="rounded-full border border-white/20 bg-white/5 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/70"
          >
            {badge}
          </span>
        ))}
      </div>
    </motion.div>
  );
}
