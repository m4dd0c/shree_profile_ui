import * as D from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import type { ComponentProps } from "react";
import { cn } from "../../lib/cn";

export const Dialog = D.Root;
export const DialogTrigger = D.Trigger;
export const DialogClose = D.Close;
export const DialogTitle = D.Title;
export const DialogDescription = D.Description;

export function DialogContent({ className, children, ...props }: ComponentProps<typeof D.Content>) {
  return (
    <D.Portal>
      <D.Overlay className="fixed inset-0 z-50 bg-ink/80" />
      <D.Content className={cn("fixed z-50 bg-paper text-ink", className)} {...props}>
        {children}
        <D.Close className="absolute top-3 right-3 grid size-10 cursor-pointer place-items-center rounded-sm bg-paper text-ink" aria-label="Close">
          <X size={20} />
        </D.Close>
      </D.Content>
    </D.Portal>
  );
}
