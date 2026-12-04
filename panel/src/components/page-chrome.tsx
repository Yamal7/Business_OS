import Link from "next/link";
import { cn } from "@/lib/cn";

export function PageHeader({
  title,
  meta,
  actions,
  tabs,
}: {
  title: string;
  meta?: React.ReactNode;
  actions?: React.ReactNode;
  tabs?: React.ReactNode;
}) {
  return (
    <div className="border-b border-border">
      <div className="flex h-11 items-center gap-2 px-5">
        <h1 className="m-0 text-[13px] font-medium tracking-[-0.01em]">
          {title}
        </h1>
        {meta ? <div className="text-fg-muted">{meta}</div> : null}
        <div className="ml-auto flex items-center gap-2">{actions}</div>
      </div>
      {tabs ? (
        <div className="flex items-center gap-1 px-4 pb-2">{tabs}</div>
      ) : null}
    </div>
  );
}

export function TabLink({
  active,
  children,
  href,
}: {
  active?: boolean;
  children: React.ReactNode;
  href: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex h-7 items-center rounded-full px-3 text-[13px]",
        active
          ? "bg-bg-elevated font-medium text-fg"
          : "text-fg-muted hover:text-fg",
      )}
    >
      {children}
    </Link>
  );
}

export function Section({
  title,
  count,
  action,
  children,
}: {
  title: string;
  count?: number;
  action?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section className="flex flex-col gap-1">
      <div className="flex h-9 items-center gap-2 px-1">
        <h2 className="m-0 text-[13px] font-medium">{title}</h2>
        {typeof count === "number" ? (
          <span className="tabular text-[12px] text-fg-subtle">{count}</span>
        ) : null}
        <div className="ml-auto">{action}</div>
      </div>
      <div>{children}</div>
    </section>
  );
}

export function Widget({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-[10px] bg-bg-elevated p-1">
      <div className="flex h-9 items-center px-2">
        <h2 className="m-0 text-[13px] font-medium">{title}</h2>
      </div>
      <div className="px-1 pb-1">{children}</div>
    </section>
  );
}

export function ListRow({
  href,
  children,
  className,
}: {
  href?: string;
  children: React.ReactNode;
  className?: string;
}) {
  const classes = cn(
    "grid min-h-9 items-center gap-3 rounded-[var(--radius)] px-2 hover:bg-bg-elevated",
    className,
  );
  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }
  return <div className={classes}>{children}</div>;
}
