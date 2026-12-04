import Link from "next/link";
import {
  Clock,
  Plus,
  Sun,
  TriangleAlert,
  UserRound,
} from "lucide-react";
import {
  ListRow,
  PageHeader,
  Section,
  TabLink,
  Widget,
} from "@/components/page-chrome";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { StatusDot } from "@/components/status-dot";
import { dayLabel, plural } from "@/lib/format";
import {
  dayVisits,
  inboxItems,
  overdueItems,
  slaAlerts,
  unassigned,
  visitStatusLabel,
  widgets,
} from "@/lib/synthetic-data";

const visitTone = {
  en_route: "accent",
  planned: "muted",
  in_progress: "warning",
  completed: "success",
} as const;

export default function MyDayPage() {
  const total =
    dayVisits.length +
    slaAlerts.length +
    unassigned.length +
    overdueItems.length +
    inboxItems.length;
  const label = dayLabel();
  const titled = label.charAt(0).toUpperCase() + label.slice(1);

  return (
    <div className="flex min-h-full flex-col">
      <PageHeader
        title="Mój dzień"
        meta={
          <span className="inline-flex items-center gap-2 text-[13px]">
            <Sun size={14} className="text-fg-muted" aria-hidden />
            <time>{titled}</time>
          </span>
        }
        actions={
          <span className="tabular text-[12px] text-fg-subtle">
            {total} {plural(total, "sprawa", "sprawy", "spraw")}
          </span>
        }
        tabs={
          <>
            <TabLink href="/dashboard" active>
              Dziś
            </TabLink>
            <TabLink href="/dashboard/soon/planowanie">Ten tydzień</TabLink>
            <TabLink href="/dashboard/notifications">Aktywność</TabLink>
          </>
        }
      />

      <div className="flex flex-wrap items-start gap-4 p-3 pb-6">
        <div className="flex min-w-0 flex-[999_1_560px] flex-col gap-4">
          <Section title="Zagrożone SLA" count={slaAlerts.length}>
            {slaAlerts.length ? (
              slaAlerts.map((item) => (
                <ListRow
                  key={item.id}
                  className="grid-cols-[72px_minmax(0,1fr)_auto]"
                >
                  <span className="tabular text-[12px] text-danger">
                    {item.code}
                  </span>
                  <span className="ell">
                    <span className="font-medium">{item.title}</span>
                    <span className="ml-2 text-fg-muted">{item.customer}</span>
                  </span>
                  <span className="text-[12px] text-fg-muted">{item.detail}</span>
                </ListRow>
              ))
            ) : (
              <EmptyState title="Brak zagrożonych SLA" />
            )}
          </Section>

          <Section
            title="Wizyty"
            count={dayVisits.length}
            action={
              <Button variant="ghost" size="icon" aria-label="Zaplanuj wizytę">
                <Plus size={16} />
              </Button>
            }
          >
            {dayVisits.map((v) => (
              <ListRow
                key={v.id}
                href="/dashboard/soon/zlecenia"
                className="grid-cols-[48px_64px_14px_minmax(0,1fr)_40px]"
              >
                <span className="tabular text-fg-muted">{v.time}</span>
                <span className="tabular text-[12px] text-fg-subtle">
                  {v.ticket}
                </span>
                <StatusDot tone={visitTone[v.status]} />
                <span className="ell">
                  <span className="font-medium">{v.subject}</span>
                  <span className="ml-2 text-fg-muted">
                    {v.customer} · {v.city}
                  </span>
                </span>
                <span
                  className="inline-flex size-6 items-center justify-center rounded-full bg-bg-elevated text-[11px] font-medium"
                  title={visitStatusLabel[v.status]}
                >
                  {v.tech}
                </span>
              </ListRow>
            ))}
          </Section>

          <Section title="Bez technika" count={unassigned.length}>
            {unassigned.map((item) => (
              <ListRow
                key={item.id}
                className="grid-cols-[72px_minmax(0,1fr)_auto]"
              >
                <span className="tabular text-[12px] text-fg-subtle">
                  {item.code}
                </span>
                <span className="ell">
                  <span className="font-medium">{item.title}</span>
                  <span className="ml-2 text-fg-muted">{item.customer}</span>
                </span>
                <Badge tone="warning">Bez przydziału</Badge>
              </ListRow>
            ))}
          </Section>

          <Section title="Skrzynka" count={inboxItems.length}>
            {inboxItems.map((item) => (
              <ListRow
                key={item.id}
                href="/dashboard/notifications"
                className="grid-cols-[72px_minmax(0,1fr)]"
              >
                <span className="text-[12px] text-fg-subtle">{item.code}</span>
                <span className="ell">
                  <span className="font-medium">{item.title}</span>
                  <span className="ml-2 text-fg-muted">{item.customer}</span>
                </span>
              </ListRow>
            ))}
          </Section>

          <Section title="Po terminie" count={overdueItems.length}>
            {overdueItems.map((item) => (
              <ListRow
                key={item.id}
                className="grid-cols-[72px_minmax(0,1fr)_auto]"
              >
                <span className="tabular text-[12px] text-danger">
                  {item.code}
                </span>
                <span className="ell font-medium">{item.title}</span>
                <span className="text-[12px] text-fg-muted">{item.detail}</span>
              </ListRow>
            ))}
          </Section>
        </div>

        <aside className="flex w-full flex-[1_1_280px] flex-col gap-3">
          <Widget title="Zespół dziś">
            {widgets.teamToday.map((person) => (
              <div
                key={person.id}
                className="flex h-8 items-center gap-2 rounded-[var(--radius)] px-2"
              >
                <span className="inline-flex size-5 items-center justify-center rounded-full bg-bg text-[10px] font-medium">
                  {person.id}
                </span>
                <span className="ell flex-1 text-fg-muted">{person.label}</span>
                {person.active ? <StatusDot tone="accent" /> : null}
                <span className="tabular text-[12px]">
                  {person.done}/{person.total}
                </span>
              </div>
            ))}
          </Widget>

          <Widget title="Ten tydzień">
            <Stat
              icon={<Clock size={14} className="text-fg-muted" />}
              label="Wizyty"
              value={widgets.week.visits}
            />
            <Stat
              icon={<TriangleAlert size={14} className="text-fg-muted" />}
              label="Przeglądy"
              value={widgets.week.reviews}
            />
            <Stat
              icon={<UserRound size={14} className="text-fg-muted" />}
              label="Montaże"
              value={widgets.week.installs}
            />
          </Widget>

          <Widget title="Sprzedaż">
            <Stat
              href="/dashboard/soon/leady"
              label="Leady do kontaktu"
              value={widgets.sales.leads}
            />
            <Stat
              href="/dashboard/offers"
              label="Oferty u klientów"
              value={widgets.sales.offersAtClients}
            />
            <Stat
              href="/dashboard/soon/szanse"
              label="Szanse po terminie"
              value={widgets.sales.overdueChances}
              danger
            />
            <Stat
              label="Wygrane w miesiącu"
              value={widgets.sales.wonThisMonth}
            />
          </Widget>
        </aside>
      </div>
    </div>
  );
}

function Stat({
  icon,
  label,
  value,
  href,
  danger,
}: {
  icon?: React.ReactNode;
  label: string;
  value: number;
  href?: string;
  danger?: boolean;
}) {
  const content = (
    <>
      {icon}
      <span className="ell flex-1 text-fg-muted">{label}</span>
      {danger ? <StatusDot tone="danger" /> : null}
      <span className="tabular font-medium">{value}</span>
    </>
  );
  if (href) {
    return (
      <Link
        href={href}
        className="flex h-8 items-center gap-2 rounded-[var(--radius)] px-2 hover:bg-bg"
      >
        {content}
      </Link>
    );
  }
  return (
    <div className="flex h-8 items-center gap-2 rounded-[var(--radius)] px-2">
      {content}
    </div>
  );
}
