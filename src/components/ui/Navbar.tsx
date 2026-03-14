"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Heart, Search, ShoppingBag, Menu } from "lucide-react";

const navLinks = [
  { label: "Men", href: "/shop" },
  { label: "Women", href: "/shop" },
  { label: "Kids", href: "/shop" },
  { label: "Jordan", href: "/shop" },
  { label: "Sale", href: "/shop" },
  { label: "SNKRS", href: "/snkrs" },
];

export function Navbar() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 20);
  });

  useEffect(() => {
    if (!menuOpen) return;
    const closeOnResize = () => setMenuOpen(false);
    window.addEventListener("resize", closeOnResize);
    return () => window.removeEventListener("resize", closeOnResize);
  }, [menuOpen]);

  return (
    <motion.header
      className={`fixed inset-x-0 top-0 z-50 transition-all ${
        scrolled
          ? "bg-black/85 backdrop-blur-md border-b border-white/10"
          : "bg-transparent"
      }`}
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 lg:px-10">
        <Link
          href="/"
          className="flex items-center gap-2 text-lg font-heading tracking-[0.24em] text-white"
          aria-label="Nike Inspired Home"
        >
          <span className="text-volt">NIKE</span> INSPIRED
        </Link>

        <div className="hidden items-center gap-6 text-xs font-semibold uppercase tracking-[0.18em] text-white/80 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="transition-colors hover:text-white"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-4 text-white">
          <button
            className="hidden h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 transition hover:border-volt/60 md:flex"
            aria-label="Search"
          >
            <Search size={18} />
          </button>
          <button
            className="hidden h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 transition hover:border-volt/60 md:flex"
            aria-label="Favorites"
          >
            <Heart size={18} />
          </button>
          <button
            className="relative hidden h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 transition hover:border-volt/60 md:flex"
            aria-label="Bag"
          >
            <ShoppingBag size={18} />
            <span className="absolute -right-1 -top-1 rounded-full bg-volt px-1.5 py-0.5 text-[10px] font-bold text-black">
              2
            </span>
          </button>
          <button
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/5 md:hidden"
            aria-label="Open menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <Menu size={20} />
          </button>
        </div>
      </nav>
      {menuOpen && (
        <div className="md:hidden">
          <div className="mx-auto flex max-w-6xl flex-col gap-4 border-t border-white/10 bg-black/95 px-6 py-6 text-sm font-semibold uppercase tracking-[0.2em] text-white">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="transition-colors hover:text-volt"
              >
                {link.label}
              </Link>
            ))}
            <div className="flex gap-3 pt-2">
              <button
                className="h-10 w-10 rounded-full border border-white/15 bg-white/5"
                aria-label="Search"
              >
                <Search size={18} className="mx-auto" />
              </button>
              <button
                className="h-10 w-10 rounded-full border border-white/15 bg-white/5"
                aria-label="Favorites"
              >
                <Heart size={18} className="mx-auto" />
              </button>
              <button
                className="relative h-10 w-10 rounded-full border border-white/15 bg-white/5"
                aria-label="Bag"
              >
                <ShoppingBag size={18} className="mx-auto" />
                <span className="absolute -right-1 -top-1 rounded-full bg-volt px-1.5 py-0.5 text-[10px] font-bold text-black">
                  2
                </span>
              </button>
            </div>
          </div>
        </div>
      )}
    </motion.header>
  );
}
