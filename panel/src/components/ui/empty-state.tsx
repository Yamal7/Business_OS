import { cn } from "@/lib/cn";

export function EmptyState({
  title,
  description,
  action,
  className,
}: {
  title: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-start gap-2 px-4 py-8 text-[13px]",
        className,
      )}
      role="status"
    >
      <p className="m-0 font-medium text-fg">{title}</p>
      {description ? (
        <p className="m-0 max-w-md text-fg-muted">{description}</p>
      ) : null}
      {action}
    </div>
  );
}
