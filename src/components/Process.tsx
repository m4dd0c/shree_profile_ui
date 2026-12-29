import { motion } from "motion/react";
import { steps } from "../data";

const promises = [
  ["Premium materials", "High-grade aluminium and toughened glass, chosen for durability and finish."],
  ["Precise finishing", "Exact measurements, and care at every cut, joint and edge."],
  ["Expert installers", "Skilled technicians fit it safely and properly."],
];

export function Process() {
  return (
    <section id="process" className="border-t border-line py-20 sm:py-28">
      <div className="wrap">
        <h2 className="h-section">From enquiry to handover</h2>
        <ol className="mt-12 grid gap-8 lg:grid-cols-5 lg:gap-5">
          {steps.map(([title, text], i) => (
            <li key={title} className="relative border-t border-ink/20 pt-5">
              <motion.span
                aria-hidden
                className="absolute -top-px left-0 h-0.5 bg-brand"
                initial={{ width: 0 }}
                whileInView={{ width: "100%" }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.25 }}
              />
              <span className="text-sm font-semibold text-brand">Step {i + 1}</span>
              <h3 className="mt-2 text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-[15px] text-muted">{text}</p>
            </li>
          ))}
        </ol>
        <div className="mt-20 grid gap-8 rounded-sm bg-white p-7 sm:p-10 md:grid-cols-3">
          {promises.map(([title, text]) => (
            <div key={title}>
              <h3 className="text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-[15px] text-muted">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
