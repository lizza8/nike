"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useState } from "react";

type ProductGalleryProps = {
  images: string[];
  name: string;
};

export function ProductGallery({ images, name }: ProductGalleryProps) {
  const [active, setActive] = useState(0);

  return (
    <div className="space-y-4">
      <motion.div
        key={images[active]}
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-white/10"
      >
        <Image
          src={images[active]}
          alt={`${name} image ${active + 1}`}
          fill
          className="object-cover"
          sizes="(max-width: 1024px) 90vw, 40vw"
        />
      </motion.div>
      <div className="grid grid-cols-3 gap-3">
        {images.map((image, index) => (
          <button
            key={image}
            className={`relative aspect-square overflow-hidden rounded-2xl border ${
              active === index ? "border-volt" : "border-white/10"
            }`}
            onClick={() => setActive(index)}
            aria-label={`View image ${index + 1}`}
          >
            <Image
              src={image}
              alt={`${name} thumbnail ${index + 1}`}
              fill
              className="object-cover"
              sizes="120px"
            />
          </button>
        ))}
      </div>
    </div>
  );
}
