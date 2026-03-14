import Link from "next/link";
import { Instagram, Twitter, Youtube } from "lucide-react";

const columns = [
  {
    title: "Shop",
    links: ["New Releases", "Men", "Women", "Kids", "Jordan"],
  },
  {
    title: "Company",
    links: ["About", "News", "Careers", "Impact"],
  },
  {
    title: "Support",
    links: ["Help", "Returns", "Shipping", "Contact"],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black px-6 py-16 text-white">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[1.2fr_2fr_1fr]">
        <div>
          <p className="font-heading text-2xl tracking-[0.2em]">
            NIKE <span className="text-volt">INSPIRED</span>
          </p>
          <p className="mt-4 text-sm text-white/60">
            A premium concept storefront celebrating the future of motion.
          </p>
        </div>
        <div className="grid gap-8 sm:grid-cols-3">
          {columns.map((col) => (
            <div key={col.title}>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/60">
                {col.title}
              </p>
              <div className="mt-4 flex flex-col gap-3 text-sm">
                {col.links.map((link) => (
                  <Link
                    key={link}
                    href="/shop"
                    className="text-white/80 transition hover:text-volt"
                  >
                    {link}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="flex flex-col gap-4">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/60">
            Social
          </p>
          <div className="flex gap-3">
            <Link
              href="https://instagram.com"
              aria-label="Instagram"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 transition hover:border-volt/60"
            >
              <Instagram size={18} />
            </Link>
            <Link
              href="https://twitter.com"
              aria-label="Twitter"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 transition hover:border-volt/60"
            >
              <Twitter size={18} />
            </Link>
            <Link
              href="https://youtube.com"
              aria-label="YouTube"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 transition hover:border-volt/60"
            >
              <Youtube size={18} />
            </Link>
          </div>
          <p className="text-xs text-white/50">
            © 2026 Nike Inspired. Concept only.
          </p>
        </div>
      </div>
    </footer>
  );
}
