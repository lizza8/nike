"use client";

import Image from "next/image";
import { useState } from "react";

const colors = [
  { name: "Volt", value: "#CEFF00" },
  { name: "Black", value: "#000000" },
  { name: "Sport Red", value: "#E60000" },
  { name: "Cool Grey", value: "#757575" },
  { name: "White", value: "#FFFFFF" },
];

export default function CustomPage() {
  const [activeColor, setActiveColor] = useState(colors[0]);

  return (
    <div className="bg-black px-6 pb-24 pt-12 lg:px-10">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.4em] text-white/60">
              Nike By You
            </p>
            <h1 className="mt-4 font-heading text-5xl uppercase tracking-[0.1em] text-white md:text-6xl">
              Build your signature
            </h1>
          </div>
          <p className="max-w-sm text-sm text-white/70">
            Choose your colorway, visualize instantly, and craft the future.
          </p>
        </div>
        <div className="mt-12 grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/10 bg-white/5">
            <Image
              src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1600&q=80"
              alt="Custom sneaker preview"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 90vw, 60vw"
            />
            <div className="absolute inset-0" style={{ background: activeColor.value, mixBlendMode: "color" }} />
          </div>
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/60">
              Choose color
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              {colors.map((color) => (
                <button
                  key={color.name}
                  className={`flex items-center gap-2 rounded-full border px-4 py-2 text-xs uppercase tracking-[0.2em] ${
                    activeColor.name === color.name
                      ? "border-volt text-volt"
                      : "border-white/20 text-white/60"
                  }`}
                  onClick={() => setActiveColor(color)}
                >
                  <span
                    className="h-3 w-3 rounded-full"
                    style={{ background: color.value }}
                  />
                  {color.name}
                </button>
              ))}
            </div>
            <div className="mt-8 rounded-2xl border border-white/10 bg-black/40 p-4 text-sm text-white/70">
              <p className="text-xs uppercase tracking-[0.3em] text-white/60">
                Preview
              </p>
              <p className="mt-2">
                {activeColor.name} base with high-contrast trim and volt laces.
              </p>
            </div>
            <button className="mt-6 w-full rounded-full border border-volt/40 bg-volt/10 px-6 py-3 text-xs font-semibold uppercase tracking-[0.3em] text-volt">
              Save design
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
