import * as React from "react";
import { cn } from "@/lib/cn";

export const Input = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(({ className, ...props }, ref) => (
  <input
    ref={ref}
    className={cn(
      "h-8 w-full rounded-[var(--radius)] border-0 bg-bg-elevated px-3 text-[13px] text-fg placeholder:text-fg-muted outline-none focus-visible:ring-1 focus-visible:ring-accent",
      className,
    )}
    {...props}
  />
));
Input.displayName = "Input";
