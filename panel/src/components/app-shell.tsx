"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bell,
  ChevronDown,
  PanelLeft,
  Plus,
  Search,
} from "lucide-react";
import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { NavIcon } from "@/components/nav-icon";
import { cn } from "@/lib/cn";
import {
  bottomNav,
  isActive,
  navGroups,
  topNav,
  type NavEntry,
  type NavGroup,
} from "@/lib/navigation";
import { company } from "@/lib/synthetic-data";

function NavLink({
  entry,
  compact,
}: {
  entry: NavEntry;
  compact?: boolean;
}) {
  const pathname = usePathname();
  const active = isActive(entry.href, pathname);
  return (
    <Link
      href={entry.href}
      title={entry.label}
      className={cn(
        "group flex h-8 items-center gap-2 rounded-[var(--radius)] px-2 text-[13px] transition-colors duration-[var(--dur)]",
        active
          ? "bg-bg-elevated text-fg"
          : "text-fg-muted hover:bg-bg-elevated/70 hover:text-fg",
        compact && "justify-center px-0",
      )}
    >
      <NavIcon name={entry.icon} className="shrink-0 opacity-80" />
      {!compact ? (
        <>
          <span className="ell flex-1">{entry.label}</span>
          {entry.soon ? (
            <span className="text-[11px] text-fg-subtle">wkrótce</span>
          ) : null}
        </>
      ) : null}
    </Link>
  );
}

function NavSection({
  group,
  open,
  onToggle,
  compact,
}: {
  group: NavGroup;
  open: boolean;
  onToggle: () => void;
  compact?: boolean;
}) {
  if (compact) {
    return (
      <div className="flex flex-col gap-0.5">
        {group.items.map((item) => (
          <NavLink key={item.href} entry={item} compact />
        ))}
      </div>
    );
  }
  return (
    <div className="flex flex-col gap-0.5">
      <button
        type="button"
        onClick={onToggle}
        className="flex h-7 items-center gap-1 rounded-[var(--radius)] px-2 text-[11px] font-medium uppercase tracking-[0.04em] text-fg-subtle hover:text-fg-muted"
      >
        <ChevronDown
          size={12}
          className={cn(
            "transition-transform duration-[var(--dur)]",
            !open && "-rotate-90",
          )}
          aria-hidden
        />
        {group.title}
      </button>
      {open
        ? group.items.map((item) => <NavLink key={item.href} entry={item} />)
        : null}
    </div>
  );
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const [compact, setCompact] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(navGroups.map((g) => [g.id, true])),
  );
  const pathname = usePathname();
  const currentLabel = useMemo(() => {
    const all = [...topNav, ...navGroups.flatMap((g) => g.items), ...bottomNav];
    return all.find((e) => isActive(e.href, pathname))?.label ?? "Panel";
  }, [pathname]);

  return (
    <div className="flex h-dvh overflow-hidden bg-bg-sidebar text-fg">
      {mobileOpen ? (
        <button
          type="button"
          aria-label="Zamknij menu"
          className="fixed inset-0 z-40 bg-black/50 md:hidden"
          onClick={() => setMobileOpen(false)}
        />
      ) : null}

      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex h-dvh flex-col border-r border-border bg-bg-sidebar transition-all duration-[var(--dur)] md:static md:translate-x-0",
          compact ? "w-[52px]" : "w-[var(--sidebar-w)]",
          mobileOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0",
        )}
        aria-label="Nawigacja główna"
      >
        <div
          className={cn(
            "flex h-[var(--topbar-h)] items-center gap-2 px-2",
            compact && "justify-center",
          )}
        >
          {!compact ? (
            <div className="ell flex-1 px-2 text-[13px] font-medium">
              {company.name}
            </div>
          ) : (
            <span className="text-[12px] font-medium text-accent">K</span>
          )}
        </div>

        <nav className="flex flex-1 flex-col gap-4 overflow-y-auto px-2 pb-4 pt-1">
          <div className="flex flex-col gap-0.5">
            {topNav.map((entry) => (
              <NavLink key={entry.href} entry={entry} compact={compact} />
            ))}
          </div>

          {navGroups.map((group) => (
            <NavSection
              key={group.id}
              group={group}
              compact={compact}
              open={openGroups[group.id] ?? true}
              onToggle={() =>
                setOpenGroups((prev) => ({
                  ...prev,
                  [group.id]: !prev[group.id],
                }))
              }
            />
          ))}

          <div className="mt-auto flex flex-col gap-0.5 border-t border-border pt-3">
            {bottomNav.map((entry) => (
              <NavLink key={entry.href} entry={entry} compact={compact} />
            ))}
          </div>
        </nav>
      </aside>

      <div className="flex min-h-0 min-w-0 flex-1 flex-col">
        <header className="flex h-[var(--topbar-h)] shrink-0 items-center gap-2 border-b border-border bg-bg-sidebar px-3">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="md:hidden"
            aria-label="Otwórz menu"
            onClick={() => setMobileOpen(true)}
          >
            <PanelLeft size={16} />
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="hidden md:inline-flex"
            aria-label={compact ? "Rozwiń panel boczny" : "Zwiń panel boczny"}
            title="[ "
            onClick={() => setCompact((v) => !v)}
          >
            <PanelLeft size={16} />
          </Button>

          <div className="relative hidden min-w-0 max-w-sm flex-1 sm:block">
            <Search
              size={14}
              className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-fg-muted"
            />
            <Input
              aria-label="Szukaj"
              placeholder="Szukaj…  ⌘K"
              className="pl-8"
            />
          </div>

          <div className="ml-auto flex items-center gap-1">
            <Button variant="ghost" size="icon" aria-label="Nowy rekord">
              <Plus size={16} />
            </Button>
            <Button variant="ghost" size="icon" aria-label="Powiadomienia">
              <Bell size={16} />
            </Button>
            <div className="ml-1 flex items-center gap-2 rounded-[var(--radius)] px-1.5 py-1">
              <span
                className="inline-flex size-6 items-center justify-center rounded-full bg-bg-elevated text-[11px] font-medium"
                aria-hidden
              >
                {company.user.initials}
              </span>
              <span className="hidden text-[12px] text-fg-muted lg:inline">
                {company.user.name}
              </span>
            </div>
          </div>
        </header>

        <div className="flex min-h-0 flex-1 flex-col p-2">
          <main className="min-h-0 flex-1 overflow-y-auto rounded-xl border border-border bg-bg text-fg">
            <div className="sr-only">{currentLabel}</div>
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}
