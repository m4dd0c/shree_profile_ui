import { Menu } from "lucide-react";
import { whatsapp } from "../data";
import { buttonClass } from "./ui/button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "./ui/dialog";

const links = [
  ["Services", "#services"],
  ["Profiles & glass", "#configure"],
  ["Our work", "#work"],
  ["Process", "#process"],
  ["Contact", "#contact"],
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur">
      <div className="wrap flex h-18 items-center justify-between gap-6">
        <a href="#top" aria-label="Shree Profile & Glass, home">
          <img src="/logo.webp" alt="Shree Profile and Glass" width="96" height="48" className="h-12 w-auto" />
        </a>
        <nav className="hidden items-center gap-8 text-[15px] lg:flex">
          {links.map(([label, href]) => (
            <a key={href} href={href} className="text-muted hover:text-ink">{label}</a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href={whatsapp("Hello, I would like a quote.")} target="_blank" rel="noreferrer" className={buttonClass("primary", "h-10 px-4 text-sm")}>
            WhatsApp us
          </a>
          <Dialog>
            <DialogTrigger className="grid size-10 place-items-center lg:hidden" aria-label="Open menu">
              <Menu />
            </DialogTrigger>
            <DialogContent className="inset-x-0 top-0 p-5 pt-16">
              <DialogTitle className="sr-only">Menu</DialogTitle>
              <DialogDescription className="sr-only">Page sections</DialogDescription>
              <nav className="flex flex-col">
                {links.map(([label, href]) => (
                  <DialogClose asChild key={href}>
                    <a href={href} className="border-t border-line py-4 text-xl">{label}</a>
                  </DialogClose>
                ))}
              </nav>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </header>
  );
}
