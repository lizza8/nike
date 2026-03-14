"use client";

import { useMemo, useState } from "react";
import { ProductCard } from "@/components/ui/ProductCard";
import { products } from "@/components/lib/data";

const sizes = ["6", "7", "8", "9", "10", "11", "12"];
const genders = ["Men", "Women", "Kids", "Unisex"];
const sports = ["Running", "Training", "Basketball", "Lifestyle", "Skateboarding"];
const colors = ["Black", "White", "Volt", "Sport Red", "Cool Grey"];

export function ShopGrid() {
  const [selectedGender, setSelectedGender] = useState<string | null>(null);
  const [selectedSport, setSelectedSport] = useState<string | null>(null);
  const [selectedColor, setSelectedColor] = useState<string | null>(null);
  const [visibleCount, setVisibleCount] = useState(9);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const filtered = useMemo(() => {
    return products.filter((product) => {
      if (selectedGender && product.gender !== selectedGender) return false;
      if (selectedSport && product.sport !== selectedSport) return false;
      if (
        selectedColor &&
        !product.colorways.some((color) => color === selectedColor)
      )
        return false;
      return true;
    });
  }, [selectedGender, selectedSport, selectedColor]);

  const visibleProducts = filtered.slice(0, visibleCount);

  return (
    <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
      <div className="flex items-center justify-between gap-4 rounded-3xl border border-white/10 bg-white/5 p-4 lg:hidden">
        <p className="text-xs uppercase tracking-[0.3em] text-white/60">
          Filters
        </p>
        <button
          className="rounded-full border border-white/20 px-4 py-2 text-xs uppercase tracking-[0.2em] text-white"
          onClick={() => setMobileFiltersOpen(true)}
        >
          Open
        </button>
      </div>
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 flex items-end bg-black/70 p-4 lg:hidden">
          <div className="w-full rounded-3xl border border-white/10 bg-black p-6">
            <div className="flex items-center justify-between">
              <p className="text-xs uppercase tracking-[0.3em] text-white/60">
                Filters
              </p>
              <button
                className="text-xs uppercase tracking-[0.3em] text-white"
                onClick={() => setMobileFiltersOpen(false)}
              >
                Close
              </button>
            </div>
            <div className="mt-6 space-y-6 text-sm text-white/80">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/60">
                  Gender
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {genders.map((gender) => (
                    <button
                      key={gender}
                      className={`rounded-full border px-3 py-1 text-xs uppercase tracking-[0.2em] ${
                        selectedGender === gender
                          ? "border-volt text-volt"
                          : "border-white/20 text-white/60"
                      }`}
                      onClick={() =>
                        setSelectedGender(
                          selectedGender === gender ? null : gender
                        )
                      }
                    >
                      {gender}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/60">
                  Sport
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {sports.map((sport) => (
                    <button
                      key={sport}
                      className={`rounded-full border px-3 py-1 text-xs uppercase tracking-[0.2em] ${
                        selectedSport === sport
                          ? "border-volt text-volt"
                          : "border-white/20 text-white/60"
                      }`}
                      onClick={() =>
                        setSelectedSport(
                          selectedSport === sport ? null : sport
                        )
                      }
                    >
                      {sport}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/60">
                  Color
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {colors.map((color) => (
                    <button
                      key={color}
                      className={`rounded-full border px-3 py-1 text-xs uppercase tracking-[0.2em] ${
                        selectedColor === color
                          ? "border-volt text-volt"
                          : "border-white/20 text-white/60"
                      }`}
                      onClick={() =>
                        setSelectedColor(
                          selectedColor === color ? null : color
                        )
                      }
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>
              <button
                className="w-full rounded-full border border-white/20 px-4 py-3 text-xs font-semibold uppercase tracking-[0.3em] text-white"
                onClick={() => setMobileFiltersOpen(false)}
              >
                Apply
              </button>
            </div>
          </div>
        </div>
      )}
      <aside className="hidden rounded-3xl border border-white/10 bg-white/5 p-6 lg:block">
        <div className="space-y-6 text-sm text-white/80">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/60">
              Gender
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {genders.map((gender) => (
                <button
                  key={gender}
                  className={`rounded-full border px-3 py-1 text-xs uppercase tracking-[0.2em] ${
                    selectedGender === gender
                      ? "border-volt text-volt"
                      : "border-white/20 text-white/60"
                  }`}
                  onClick={() =>
                    setSelectedGender(selectedGender === gender ? null : gender)
                  }
                >
                  {gender}
                </button>
              ))}
            </div>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/60">
              Sport
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {sports.map((sport) => (
                <button
                  key={sport}
                  className={`rounded-full border px-3 py-1 text-xs uppercase tracking-[0.2em] ${
                    selectedSport === sport
                      ? "border-volt text-volt"
                      : "border-white/20 text-white/60"
                  }`}
                  onClick={() =>
                    setSelectedSport(selectedSport === sport ? null : sport)
                  }
                >
                  {sport}
                </button>
              ))}
            </div>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/60">
              Size
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {sizes.map((size) => (
                <span
                  key={size}
                  className="rounded-full border border-white/20 px-3 py-1 text-xs uppercase tracking-[0.2em] text-white/60"
                >
                  {size}
                </span>
              ))}
            </div>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/60">
              Color
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {colors.map((color) => (
                <button
                  key={color}
                  className={`rounded-full border px-3 py-1 text-xs uppercase tracking-[0.2em] ${
                    selectedColor === color
                      ? "border-volt text-volt"
                      : "border-white/20 text-white/60"
                  }`}
                  onClick={() =>
                    setSelectedColor(selectedColor === color ? null : color)
                  }
                >
                  {color}
                </button>
              ))}
            </div>
          </div>
        </div>
      </aside>

      <div>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm text-white/60">
            Showing {visibleProducts.length} of {filtered.length} products
          </p>
          <div className="rounded-full border border-white/20 px-4 py-2 text-xs uppercase tracking-[0.2em] text-white/70">
            Sort: Featured
          </div>
        </div>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {visibleProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        {visibleCount < filtered.length && (
          <div className="mt-10 flex justify-center">
            <button
              className="rounded-full border border-white/20 px-6 py-3 text-xs font-semibold uppercase tracking-[0.3em] text-white transition hover:border-volt hover:text-volt"
              onClick={() => setVisibleCount((count) => count + 6)}
            >
              Load more
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
