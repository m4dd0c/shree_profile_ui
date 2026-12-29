import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import { categories, instagram, projects, type Category } from "../data";
import { cn } from "../lib/cn";
import { Button, buttonClass } from "./ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "./ui/dialog";

const PAGE = 9;

export function Work() {
  const [category, setCategory] = useState<Category>("All");
  const [limit, setLimit] = useState(PAGE);
  const [index, setIndex] = useState<number | null>(null);

  const matches = category === "All" ? projects : projects.filter((p) => p.category === category);
  const current = index === null ? null : matches[index];
  const step = (by: number) => setIndex((i) => (i === null ? i : (i + by + matches.length) % matches.length));

  return (
    <section id="work" className="py-20 sm:py-28">
      <div className="wrap">
        <h2 className="h-section">Recent installations</h2>
        <p className="mt-4 max-w-lg text-muted">Photographed on site, in our clients' homes.</p>
        <div className="mt-8 flex gap-2 overflow-x-auto pb-1" role="group" aria-label="Filter projects">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={c === category}
              onClick={() => { setCategory(c); setLimit(PAGE); }}
              className={cn("shrink-0 cursor-pointer rounded-sm border px-4 py-2 text-[15px]", c === category ? "border-ink bg-ink text-paper" : "border-line hover:border-ink")}
            >
              {c}
            </button>
          ))}
        </div>

        <ul className="mt-8 grid grid-cols-2 gap-x-3 gap-y-7 sm:gap-x-5 lg:grid-cols-3">
          {matches.slice(0, limit).map((p, i) => (
            <li key={p.src}>
              <button type="button" onClick={() => setIndex(i)} className="group block w-full cursor-pointer text-left">
                <span className="block aspect-[4/5] overflow-hidden rounded-sm bg-line">
                  {/* slight bottom crop hides the phone watermark on a few site photos */}
                  <img src={p.src} alt={p.title} loading="lazy" className="size-full scale-[1.12] object-cover object-top transition-transform duration-700 group-hover:scale-[1.16] [transform-origin:top]" />
                </span>
                <span className="mt-2.5 block text-sm sm:text-[15px]">{p.title}</span>
              </button>
            </li>
          ))}
        </ul>

        <div className="mt-10 flex flex-wrap justify-center gap-3">
          {matches.length > limit && (
            <Button variant="outline" onClick={() => setLimit(matches.length)}>Show all {matches.length}</Button>
          )}
          <a href={instagram} target="_blank" rel="noreferrer" className={buttonClass("outline")}>More on Instagram</a>
        </div>
      </div>

      <Dialog open={current !== null} onOpenChange={(o) => !o && setIndex(null)}>
        {current && (
          <DialogContent
            className="inset-0 flex flex-col bg-ink p-4 text-paper"
            onKeyDown={(e) => {
              if (e.key === "ArrowLeft") step(-1);
              if (e.key === "ArrowRight") step(1);
            }}
          >
            <DialogTitle className="pr-14 text-base font-medium">{current.title}</DialogTitle>
            <DialogDescription className="text-sm text-paper/60">
              {index! + 1} of {matches.length}
            </DialogDescription>
            <img src={current.src} alt={current.title} className="my-3 min-h-0 flex-1 object-contain" />
            <div className="flex justify-center gap-3">
              <Button variant="light" className="w-16 px-0" onClick={() => step(-1)} aria-label="Previous photo"><ChevronLeft /></Button>
              <Button variant="light" className="w-16 px-0" onClick={() => step(1)} aria-label="Next photo"><ChevronRight /></Button>
            </div>
          </DialogContent>
        )}
      </Dialog>
    </section>
  );
}
