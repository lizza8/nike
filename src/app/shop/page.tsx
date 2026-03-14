import { ShopGrid } from "@/components/sections/ShopGrid";

export const metadata = {
  title: "Shop — Nike Inspired",
  description: "Browse futuristic sneakers and apparel.",
};

export default function ShopPage() {
  return (
    <div className="bg-black px-6 pb-24 pt-12 lg:px-10">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.4em] text-white/60">
              Shop
            </p>
            <h1 className="mt-4 font-heading text-5xl uppercase tracking-[0.1em] text-white md:text-6xl">
              Premium sneaker energy
            </h1>
          </div>
          <p className="max-w-sm text-sm text-white/70">
            Explore the latest drops, curated essentials, and futuristic
            silhouettes designed for peak performance.
          </p>
        </div>
        <div className="mt-12">
          <ShopGrid />
        </div>
      </div>
    </div>
  );
}
