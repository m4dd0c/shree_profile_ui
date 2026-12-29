import { useId, useState } from "react";
import { whatsapp } from "../data";
import { cn } from "../lib/cn";
import { buttonClass } from "./ui/button";

const series = [
  { name: "Ultra Slim", size: "16 × 45", face: 16 },
  { name: "Premium Slim", size: "10 × 45", face: 10 },
  { name: "Minimal", size: "7 × 45", face: 7 },
  { name: "Compact", size: "10 × 40", face: 10 },
];
const glasses = ["Clear", "Tinted", "Frosted", "Fluted", "Mirror"] as const;
type Glass = (typeof glasses)[number];

const W = 480;
const H = 600;
const VIEW = "/work/img15.webp";

/** A two-shutter elevation. Frame width is proportional to the profile's face width. */
function Elevation({ face, glass }: { face: number; glass: Glass }) {
  const blur = useId();
  const frame = face * 1.1;
  const scene = (extra?: object) => (
    <image href={VIEW} width={W} height={H} preserveAspectRatio="xMidYMid slice" {...extra} />
  );
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label={`Two-shutter frame with ${glass.toLowerCase()} glass`}>
      <filter id={blur} x="-10%" y="-10%" width="120%" height="120%">
        <feGaussianBlur stdDeviation="9" />
      </filter>
      {glass === "Fluted" ? (
        // each flute shows a wider strip of the scene squeezed into its own width
        Array.from({ length: 32 }, (_, i) => (
          <svg key={i} x={(i * W) / 32} width={W / 32 + 0.5} height={H} viewBox={`${(i * W) / 32 - 10} 0 ${W / 32 + 20} ${H}`} preserveAspectRatio="none">
            {scene()}
            <rect x={(i * W) / 32 - 10} width="12" height={H} fill="#fff" opacity="0.18" />
          </svg>
        ))
      ) : glass === "Mirror" ? (
        <>
          {scene({ transform: `translate(${W} 0) scale(-1 1)` })}
          <rect width={W} height={H} fill="#aebcc2" opacity="0.45" />
        </>
      ) : (
        scene(glass === "Frosted" ? { filter: `url(#${blur})` } : undefined)
      )}
      {glass === "Tinted" && <rect width={W} height={H} fill="#1b120c" opacity="0.62" />}
      {glass === "Frosted" && <rect width={W} height={H} fill="#eef1f1" opacity="0.45" />}
      <path d={`M70 ${H} L300 0 H350 L120 ${H}Z`} fill="#fff" opacity="0.08" />
      {[0, W / 2].map((x) => (
        <rect
          key={x}
          x={x + frame / 2}
          y={frame / 2}
          width={W / 2 - frame}
          height={H - frame}
          fill="none"
          stroke="#1d1c1b"
          className="transition-[stroke-width] duration-300"
          strokeWidth={frame}
        />
      ))}
      {[W / 2 - frame - 8, W / 2 + frame + 4].map((x) => (
        <rect key={x} x={x} y={H / 2 - 55} width="4" height="110" rx="2" fill="#c3a474" />
      ))}
    </svg>
  );
}

export function Configurator() {
  const [s, setS] = useState(1);
  const [glass, setGlass] = useState<Glass>("Fluted");
  const picked = series[s];
  return (
    <section id="configure" className="bg-ink py-20 text-paper sm:py-28">
      <div className="wrap grid gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <h2 className="h-section">Pick your frame and glass</h2>
          <p className="mt-5 max-w-md text-paper/70">
            See how the slim series and glass finishes compare, then send us the combination you like.
          </p>

          <fieldset className="mt-10">
            <legend className="mb-3 font-medium">Profile series</legend>
            <div className="border-t border-white/15">
              {series.map((item, i) => (
                <label key={item.name} className="flex cursor-pointer items-center gap-4 border-b border-white/15 py-3.5 has-focus-visible:outline-2 has-focus-visible:outline-bronze">
                  <input type="radio" name="series" className="sr-only" checked={s === i} onChange={() => setS(i)} />
                  <span className="flex w-6 justify-center">
                    <span className={cn("block h-8", s === i ? "bg-bronze" : "bg-white/30")} style={{ width: item.face }} />
                  </span>
                  <span className={cn("flex-1", s === i ? "font-semibold" : "text-paper/70")}>{item.name}</span>
                  <span className="text-sm tabular-nums text-paper/70">{item.size} mm</span>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset className="mt-8">
            <legend className="mb-3 font-medium">Glass</legend>
            <div className="flex flex-wrap gap-2">
              {glasses.map((g) => (
                <label key={g} className={cn("cursor-pointer rounded-sm border px-4 py-2 text-[15px] has-focus-visible:outline-2 has-focus-visible:outline-bronze", glass === g ? "border-paper bg-paper text-ink" : "border-white/25 hover:border-white/60")}>
                  <input type="radio" name="glass" className="sr-only" checked={glass === g} onChange={() => setGlass(g)} />
                  {g}
                </label>
              ))}
            </div>
          </fieldset>

          <a
            href={whatsapp(`Hello, I would like a quote for the ${picked.name} (${picked.size} mm) profile with ${glass.toLowerCase()} glass.`)}
            target="_blank"
            rel="noreferrer"
            className={buttonClass("light", "mt-10")}
          >
            Quote this combination
          </a>
        </div>

        <figure className="self-center">
          <Elevation face={picked.face} glass={glass} />
          <figcaption className="mt-3 text-sm text-paper/60">
            Illustration only. Frame widths are shown in proportion to each other; ask us for physical samples before choosing.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
