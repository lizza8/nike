"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { Button } from "@/components/ui/Button";

export function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 120]);

  return (
    <section className="relative min-h-screen overflow-hidden bg-black pt-24">
      <motion.div style={{ y }} className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=2000&q=80"
          alt="Hero sneaker"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black" />
        <div className="absolute inset-0 bg-radial-volt" />
        <div className="absolute inset-0 bg-conic-energy opacity-70" />
        <div className="absolute inset-0 bg-spectrum-glow opacity-70" />
      </motion.div>

      <div className="relative z-10 mx-auto flex min-h-screen max-w-6xl flex-col justify-center px-6 pb-24 pt-24 lg:px-10">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-xs font-semibold uppercase tracking-[0.4em] text-white/70"
        >
          2026 concept drop
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="mt-4 max-w-3xl font-heading text-6xl uppercase tracking-[0.08em] text-white md:text-7xl lg:text-8xl"
        >
          Just Do It
        </motion.h1>
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-4 inline-flex items-center gap-3 rounded-full border border-white/20 bg-black/60 px-4 py-2 text-[10px] uppercase tracking-[0.3em] text-aqua"
        >
          <span className="h-2 w-2 animate-pulse rounded-full bg-aqua" />
          Future Energy Capsule
        </motion.div>
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-4 max-w-xl text-base text-white/70 md:text-lg"
        >
          Engineered for athletes. Designed for tomorrow. Hyperlight cushioning,
          bold silhouettes, and energy that never sleeps.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-10 flex flex-wrap gap-4"
        >
          <Button href="/shop" variant="primary" ariaLabel="Shop new releases">
            Shop New Releases
          </Button>
          <Button href="/custom" variant="outline" ariaLabel="Customize">
            Customize
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 0] }}
          transition={{ repeat: Infinity, duration: 2.6 }}
          className="mt-16 flex items-center gap-3 text-xs uppercase tracking-[0.4em] text-white/60"
        >
          <span className="h-[1px] w-10 bg-white/40" />
          Scroll
        </motion.div>
        <div className="mt-10 flex flex-wrap gap-4 text-xs uppercase tracking-[0.3em] text-white/60">
          <span className="rounded-full border border-white/20 bg-white/5 px-4 py-2">
            3D Mesh Upper
          </span>
          <span className="rounded-full border border-white/20 bg-white/5 px-4 py-2">
            Volt React Foam
          </span>
          <span className="rounded-full border border-white/20 bg-white/5 px-4 py-2">
            Adaptive Fit
          </span>
        </div>
      </div>
    </section>
  );
}
