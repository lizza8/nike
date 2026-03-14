import Image from "next/image";

const drops = [
  {
    title: "Jordan 4 Infra",
    date: "Mar 22",
    time: "09:00 AM",
    image:
      "https://images.unsplash.com/photo-1514989940723-e8e51635b782?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Air Max DN Pulse",
    date: "Mar 26",
    time: "10:00 AM",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "SB Dunk Neon Alley",
    date: "Mar 29",
    time: "08:30 AM",
    image:
      "https://images.unsplash.com/photo-1508609349937-5ec4ae374ebf?auto=format&fit=crop&w=1200&q=80",
  },
];

export default function SnkrsPage() {
  return (
    <div className="bg-black px-6 pb-24 pt-12 lg:px-10">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.4em] text-white/60">
              SNKRS
            </p>
            <h1 className="mt-4 font-heading text-5xl uppercase tracking-[0.1em] text-white md:text-6xl">
              Launch calendar
            </h1>
          </div>
          <p className="max-w-sm text-sm text-white/70">
            Secure the next wave of heat. Countdown clocks are synced globally.
          </p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {drops.map((drop) => (
            <div
              key={drop.title}
              className="overflow-hidden rounded-3xl border border-white/10 bg-white/5"
            >
              <div className="relative h-52">
                <Image
                  src={drop.image}
                  alt={drop.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 90vw, 30vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
              </div>
              <div className="p-6">
                <p className="text-xs uppercase tracking-[0.3em] text-white/60">
                  {drop.date} · {drop.time}
                </p>
                <h2 className="mt-3 font-heading text-3xl uppercase tracking-[0.1em] text-white">
                  {drop.title}
                </h2>
                <div className="mt-4 rounded-full border border-volt/40 bg-volt/10 px-4 py-2 text-xs uppercase tracking-[0.2em] text-volt">
                  Countdown 04:12:33
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
