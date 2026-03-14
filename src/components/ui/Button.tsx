"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { ReactNode } from "react";

type ButtonProps = {
  children: ReactNode;
  href?: string;
  variant?: "primary" | "outline" | "ghost";
  className?: string;
  ariaLabel?: string;
};

const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold uppercase tracking-[0.24em] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-volt/80";

const variants = {
  primary:
    "bg-white text-black hover:bg-volt hover:text-black shadow-glow",
  outline:
    "border border-white/30 text-white hover:border-aqua hover:text-aqua",
  ghost: "text-white/80 hover:text-white",
};

export function Button({
  children,
  href,
  variant = "primary",
  className = "",
  ariaLabel,
}: ButtonProps) {
  const classes = `${base} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.98 }}>
        <Link href={href} className={classes} aria-label={ariaLabel}>
          {children}
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.button
      type="button"
      className={classes}
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.98 }}
      aria-label={ariaLabel}
    >
      {children}
    </motion.button>
  );
}
