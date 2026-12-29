import { motion } from "motion/react";
import { useState } from "react";
import { cn } from "../lib/cn";
import { buttonClass } from "./ui/button";

const facts = [
  ["500+", "projects completed"],
  ["5+", "years in the trade"],
  ["2", "branches: Ahmedabad and Pune"],
];

export function Hero() {
  const [open, setOpen] = useState(false);
  return (
    <section id="top" className="wrap pt-10 pb-16 sm:pt-16 sm:pb-24">
      <div className="grid items-end gap-10 lg:grid-cols-12 lg:gap-12">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="lg:col-span-7">
          <h1 className="text-[clamp(2.75rem,7vw,5.75rem)] leading-[0.95] font-semibold tracking-[-0.03em]">
            Slim frames.<br />Clear glass.<br /><span className="text-brand">Made to fit.</span>
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted">
            Aluminium profile and glass work for wardrobes, kitchens, partitions and mirrors. Measured on site, fabricated to size and installed by our own technicians.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#contact" className={buttonClass()}>Get a free quote</a>
            <a href="#work" className={buttonClass("outline")}>See our work</a>
          </div>
          <dl className="mt-12 grid grid-cols-3 border-t border-line pt-6">
            {facts.map(([n, label]) => (
              <div key={label} className="pr-3">
                <dt className="sr-only">{label}</dt>
                <dd className="text-3xl font-semibold tracking-tight sm:text-4xl">{n}</dd>
                <dd className="mt-1 text-sm text-muted">{label}</dd>
              </div>
            ))}
          </dl>
        </motion.div>

        <figure className="lg:col-span-5">
          <div className="relative aspect-[3/4] overflow-hidden rounded-sm bg-ink">
            <img src="/work/img11.webp" alt="Fluted glass pooja room doors, closed" fetchPriority="high" className="absolute inset-0 size-full object-cover" />
            <img
              src="/work/img12.webp"
              alt={open ? "The same pooja room doors, open" : ""}
              className={cn("absolute inset-0 size-full object-cover transition-opacity duration-700", open ? "opacity-100" : "opacity-0")}
            />
          </div>
          <figcaption className="mt-3 flex items-center justify-between gap-4">
            <span className="text-sm text-muted">Pooja room doors in fluted glass, our installation</span>
            <div className="flex shrink-0 rounded-sm border border-line p-1 text-sm" role="group" aria-label="Door position">
              {[false, true].map((value) => (
                <button
                  key={String(value)}
                  type="button"
                  aria-pressed={open === value}
                  onClick={() => setOpen(value)}
                  className={cn("cursor-pointer rounded-[2px] px-3 py-1.5", open === value && "bg-ink text-paper")}
                >
                  {value ? "Open" : "Closed"}
                </button>
              ))}
            </div>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
