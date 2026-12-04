import Link from "next/link";
import { Plus } from "lucide-react";
import { PageHeader, TabLink } from "@/components/page-chrome";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { StatusDot } from "@/components/status-dot";
import { moneyPln, percent, shortDate } from "@/lib/format";
import { projectFacts, projects } from "@/lib/synthetic-data";

export default async function ProjectsPage({
  searchParams,
}: {
  searchParams: Promise<{ view?: string; empty?: string }>;
}) {
  const { view = "active", empty } = await searchParams;
  const rows =
    empty === "1"
      ? []
      : projects.filter((p) => {
          if (view === "done") return p.status === "done";
          if (view === "mine") return p.manager === "TL" && p.status === "active";
          return p.status === "active";
        });

  return (
    <div className="flex min-h-full flex-col">
      <PageHeader
        title="Projekty"
        meta={
          view !== "done" ? (
            <span className="text-[12px] text-fg-muted">
              {projectFacts.activeCount} w realizacji ·{" "}
              <span className="tabular">
                {moneyPln(projectFacts.activeValue)}
              </span>
            </span>
          ) : undefined
        }
        actions={
          <Button>
            <Plus size={14} />
            Nowy projekt
          </Button>
        }
        tabs={
          <>
            <TabLink
              href="/dashboard/projects?view=active"
              active={view === "active"}
            >
              W realizacji
            </TabLink>
            <TabLink
              href="/dashboard/projects?view=mine"
              active={view === "mine"}
            >
              Moje
            </TabLink>
            <TabLink
              href="/dashboard/projects?view=done"
              active={view === "done"}
            >
              Zakończone
            </TabLink>
          </>
        }
      />

      {view === "active" ? (
        <div className="grid gap-2 border-b border-border px-4 py-3 sm:grid-cols-4">
          <Fact label="Wartość w realizacji" value={moneyPln(projectFacts.activeValue)} />
          <Fact
            label="Marża — prognoza"
            value={percent(projectFacts.marginForecast)}
            note={`plan ${percent(projectFacts.marginPlan)}`}
            warn={projectFacts.marginForecast < projectFacts.marginPlan}
          />
          <Fact
            label="Do zafakturowania · gru"
            value={moneyPln(projectFacts.toInvoiceDec)}
          />
          <Fact
            label="Poniżej planu"
            value={String(projectFacts.belowPlan)}
            warn={projectFacts.belowPlan > 0}
          />
        </div>
      ) : null}

      {rows.length === 0 ? (
        <EmptyState
          title="Brak projektów w tym widoku"
          description="Projekt spina szansę, ofertę, zlecenia, zakupy i faktury."
          action={
            <Button variant="secondary" className="mt-2">
              Nowy projekt
            </Button>
          }
        />
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[960px] border-collapse text-left">
            <thead>
              <tr className="border-b border-border text-[12px] text-fg-muted">
                <th className="px-4 py-2 font-medium">Numer</th>
                <th className="px-3 py-2 font-medium">Projekt</th>
                <th className="px-3 py-2 font-medium">Etap</th>
                <th className="px-3 py-2 font-medium">Postęp</th>
                <th className="px-3 py-2 font-medium">Koniec</th>
                <th className="px-3 py-2 font-medium">Wartość netto</th>
                <th className="px-3 py-2 font-medium">Marża</th>
                <th className="px-4 py-2 font-medium">Kierownik</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => {
                const marginDrop = row.marginForecast < row.marginPlan;
                return (
                  <tr
                    key={row.id}
                    className="h-9 border-b border-border hover:bg-bg-elevated/60"
                  >
                    <td className="px-4">
                      <Link
                        href={`/dashboard/projects/${row.id}`}
                        className="tabular text-[12px] text-fg-subtle hover:text-accent"
                      >
                        {row.number}
                      </Link>
                    </td>
                    <td className="px-3">
                      <Link
                        href={`/dashboard/projects/${row.id}`}
                        className="ell font-medium hover:text-accent"
                      >
                        {row.name}
                      </Link>
                      <div className="ell text-[12px] text-fg-muted">
                        {row.customer} · {row.city}
                      </div>
                    </td>
                    <td className="px-3">
                      <div className="ell">{row.stage}</div>
                      <div className="text-[12px] text-fg-subtle">
                        {row.stageIndex} z {row.stageTotal}
                      </div>
                    </td>
                    <td className="px-3">
                      <div className="flex items-center gap-2">
                        <div className="h-1.5 w-20 overflow-hidden rounded-full bg-bg-elevated">
                          <div
                            className="h-full rounded-full bg-accent"
                            style={{ width: `${row.progress}%` }}
                          />
                        </div>
                        <span className="tabular text-[12px]">{row.progress}%</span>
                      </div>
                    </td>
                    <td className="px-3">
                      <span
                        className={
                          row.delayed ? "text-danger" : "text-fg-muted"
                        }
                      >
                        {shortDate(row.endOn)}
                      </span>
                    </td>
                    <td className="px-3 tabular font-medium">
                      {moneyPln(row.net)}
                    </td>
                    <td className="px-3">
                      <span className="inline-flex items-center gap-1.5 tabular text-[12px]">
                        {marginDrop ? <StatusDot tone="warning" /> : null}
                        {percent(row.marginPlan)} → {percent(row.marginForecast)}
                      </span>
                    </td>
                    <td className="px-4">
                      <span className="inline-flex size-5 items-center justify-center rounded-full bg-bg-elevated text-[10px] font-medium">
                        {row.manager}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

function Fact({
  label,
  value,
  note,
  warn,
}: {
  label: string;
  value: string;
  note?: string;
  warn?: boolean;
}) {
  return (
    <div className="rounded-[var(--radius)] bg-bg-elevated px-3 py-2">
      <div className="text-[12px] text-fg-muted">{label}</div>
      <div className="mt-0.5 flex items-center gap-1.5 tabular font-medium">
        {warn ? <StatusDot tone="warning" /> : null}
        {value}
      </div>
      {note ? (
        <div className="text-[11px] text-fg-subtle">{note}</div>
      ) : null}
    </div>
  );
}
