"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

type AccordionItem = {
  title: string;
  content: string;
};

type AccordionProps = {
  items: AccordionItem[];
};

export function Accordion({ items }: AccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {items.map((item, index) => {
        const open = openIndex === index;
        return (
          <button
            key={item.title}
            className="w-full rounded-2xl border border-white/10 bg-white/5 p-4 text-left transition hover:border-volt/40"
            onClick={() => setOpenIndex(open ? null : index)}
            aria-expanded={open}
          >
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold uppercase tracking-[0.18em] text-white">
                {item.title}
              </span>
              <ChevronDown
                size={18}
                className={`transition ${open ? "rotate-180 text-volt" : "text-white/60"}`}
              />
            </div>
            {open && (
              <p className="mt-3 text-sm text-white/70">{item.content}</p>
            )}
          </button>
        );
      })}
    </div>
  );
}
