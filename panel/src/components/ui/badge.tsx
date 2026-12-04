import { cn } from "@/lib/cn";

type Tone = "default" | "accent" | "success" | "warning" | "danger" | "muted";

const tones: Record<Tone, string> = {
  default: "bg-bg-elevated text-fg-muted",
  accent: "bg-accent-muted text-accent",
  success: "text-success bg-[color-mix(in_srgb,var(--success)_14%,transparent)]",
  warning: "text-warning bg-[color-mix(in_srgb,var(--warning)_14%,transparent)]",
  danger: "text-danger bg-[color-mix(in_srgb,var(--danger)_14%,transparent)]",
  muted: "bg-transparent text-fg-muted",
};

export function Badge({
  children,
  tone = "default",
  className,
}: {
  children: React.ReactNode;
  tone?: Tone;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex h-[22px] items-center gap-1 rounded-full px-2 text-[12px] leading-none",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
