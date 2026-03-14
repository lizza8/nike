"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { fadeUp, stagger } from "@/components/lib/motionVariants";

export function SnkrsTeaser() {
  return (
    <section className="bg-black px-6 pb-24 pt-10 lg:px-10">
      <div className="mx-auto max-w-6xl">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid gap-10 overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-r from-white/5 to-black/80 p-8 lg:grid-cols-[1.2fr_1fr] lg:items-center"
        >
          <motion.div variants={fadeUp}>
            <p className="text-xs font-semibold uppercase tracking-[0.4em] text-volt">
              Live from SNKRS
            </p>
            <h3 className="mt-4 font-heading text-4xl uppercase tracking-[0.1em] text-white">
              Launches that ignite the culture
            </h3>
            <p className="mt-4 max-w-md text-sm text-white/70">
              The next wave of elite drops lands every Friday. Join the
              countdown and secure your pair.
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              <Button href="/snkrs" ariaLabel="Explore SNKRS">
                Explore SNKRS
              </Button>
              <Button href="/shop" variant="outline" ariaLabel="Shop all">
                Shop All
              </Button>
            </div>
          </motion.div>
          <motion.div variants={fadeUp} className="relative h-64 w-full">
            <Image
              src="https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=1200&q=80"
              alt="SNKRS teaser"
              fill
              className="rounded-2xl object-cover"
              sizes="(max-width: 1024px) 90vw, 40vw"
            />
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-black/60 to-transparent" />
            <div className="absolute bottom-6 left-6 rounded-full bg-black/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-volt">
              Countdown: 04:12:33
            </div>
            <div className="absolute right-6 top-6 rounded-full border border-volt/40 bg-black/60 px-4 py-2 text-[10px] uppercase tracking-[0.3em] text-volt">
              Live Drop
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
