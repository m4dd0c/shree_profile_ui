import { ArrowUpRight } from "lucide-react";
import { services, whatsapp } from "../data";
import { cn } from "../lib/cn";
import { buttonClass } from "./ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "./ui/dialog";

export function Services() {
  return (
    <section id="services" className="border-t border-line py-20 sm:py-28">
      <div className="wrap">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <h2 className="h-section max-w-2xl">What we make</h2>
          <p className="max-w-md text-muted">
            Modern homes, offices, kitchens and commercial spaces, built in premium aluminium and toughened glass and designed around your plan.
          </p>
        </div>
        <ul className="mt-12 grid gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-6">
          {services.map((s, i) => (
            <li key={s.name} className={i < 2 ? "lg:col-span-3" : "lg:col-span-2"}>
              <Dialog>
                <DialogTrigger className="group block w-full cursor-pointer text-left">
                  <span className={cn("relative block overflow-hidden rounded-sm bg-line", i < 2 ? "aspect-[4/3]" : "aspect-[4/5]")}>
                    <img src={s.image} alt="" loading="lazy" className="size-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
                    {s.stock && <span className="absolute bottom-2 left-2 bg-ink/75 px-2 py-1 text-xs text-white">Representative image</span>}
                  </span>
                  <span className="mt-4 flex items-start justify-between gap-4 border-b border-line pb-4 group-hover:border-ink">
                    <span>
                      <span className="block text-xl font-semibold tracking-tight [font-stretch:112%]">{s.name}</span>
                      <span className="mt-1 block text-[15px] text-muted">{s.summary}</span>
                    </span>
                    <ArrowUpRight className="mt-1 shrink-0 text-brand" size={20} />
                  </span>
                </DialogTrigger>
                <DialogContent className="top-1/2 left-1/2 max-h-[90dvh] w-[min(34rem,calc(100vw-2rem))] -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-sm p-7">
                  <DialogTitle className="pr-10 text-2xl font-semibold">{s.name}</DialogTitle>
                  <DialogDescription className="mt-3 text-muted">{s.summary}</DialogDescription>
                  <h4 className="mt-6 font-semibold">{s.listTitle}</h4>
                  <ul className="mt-2">
                    {s.list.map((item) => (
                      <li key={item} className="border-b border-line py-2 text-[15px]">{item}</li>
                    ))}
                  </ul>
                  <h4 className="mt-6 font-semibold">{s.extraTitle}</h4>
                  <p className="mt-1 text-[15px] text-muted">{s.extra}</p>
                  <a href={whatsapp(`Hello, I would like a quote for ${s.name.toLowerCase()}.`)} target="_blank" rel="noreferrer" className={buttonClass("primary", "mt-7 w-full")}>
                    Ask for a quote on WhatsApp
                  </a>
                </DialogContent>
              </Dialog>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
