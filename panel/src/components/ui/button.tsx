import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/cn";

const buttonVariants = cva(
  "inline-flex h-8 items-center justify-center gap-1.5 rounded-[var(--radius)] px-3 text-[13px] font-medium transition-colors duration-[var(--dur)] ease-[var(--ease)] disabled:pointer-events-none disabled:opacity-40",
  {
    variants: {
      variant: {
        default: "bg-accent text-on-accent hover:brightness-110",
        secondary:
          "bg-bg-elevated text-fg hover:bg-[color-mix(in_srgb,var(--bg-elevated)_70%,white)]",
        ghost: "bg-transparent text-fg-muted hover:bg-bg-elevated hover:text-fg",
        outline:
          "bg-transparent text-fg border border-border hover:bg-bg-elevated",
      },
      size: {
        default: "h-8 px-3",
        sm: "h-7 px-2.5 text-xs",
        icon: "h-7 w-7 px-0",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => (
    <button
      ref={ref}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  ),
);
Button.displayName = "Button";

export { buttonVariants };
