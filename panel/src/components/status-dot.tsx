import { cn } from "@/lib/cn";

const colors = {
  accent: "bg-accent",
  success: "bg-success",
  warning: "bg-warning",
  danger: "bg-danger",
  muted: "bg-fg-muted",
} as const;

export function StatusDot({
  tone = "muted",
  className,
}: {
  tone?: keyof typeof colors;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-block size-1.5 shrink-0 rounded-full",
        colors[tone],
        className,
      )}
      aria-hidden
    />
  );
}
