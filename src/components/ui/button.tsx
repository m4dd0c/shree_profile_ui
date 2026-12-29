import type { ComponentProps } from "react";
import { cn } from "../../lib/cn";

const variants = {
  primary: "bg-brand text-white hover:bg-brand-dark",
  outline: "border border-ink/25 hover:border-ink hover:bg-ink hover:text-paper",
  light: "bg-paper text-ink hover:bg-white",
};

export const buttonClass = (variant: keyof typeof variants = "primary", className?: string) =>
  cn(
    "inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-sm px-6 text-[15px] font-medium transition-colors",
    variants[variant],
    className,
  );

export function Button({ variant, className, ...props }: ComponentProps<"button"> & { variant?: keyof typeof variants }) {
  return <button type="button" className={buttonClass(variant, className)} {...props} />;
}
