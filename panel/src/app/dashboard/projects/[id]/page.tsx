import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/page-chrome";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { StatusDot } from "@/components/status-dot";
import { moneyPln, percent, shortDate } from "@/lib/format";
import { projects } from "@/lib/synthetic-data";

const stagesByProject: Record<
  string,
  { name: string; progress: number; state: "done" | "active" | "future" }[]
> = {
  p1: [
    { name: "Przygotowanie", progress: 100, state: "done" },
    { name: "Dostawy", progress: 100, state: "done" },
    { name: "Instalacja freonowa", progress: 100, state: "done" },
    { name: "Montaż jednostek wewn.", progress: 67, state: "active" },
    { name: "Elektryka i sterowanie", progress: 45, state: "active" },
    { name: "Uruchomienie", progress: 0, state: "future" },
    { name: "Odbiór", progress: 0, state: "future" },
  ],
};

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = projects.find((p) => p.id === id);
  if (!project) notFound();
  const stages =
    stagesByProject[id] ??
    Array.from({ length: project.stageTotal }, (_, i) => ({
      name: `Etap ${i + 1}`,
      progress:
        i + 1 < project.stageIndex
          ? 100
          : i + 1 === project.stageIndex
            ? project.progress
            : 0,
      state:
        i + 1 < project.stageIndex
          ? ("done" as const)
          : i + 1 === project.stageIndex
            ? ("active" as const)
            : ("future" as const),
    }));

  return (
    <div className="flex min-h-full flex-col">
      <PageHeader
        title={project.number}
        meta={
          <span className="text-[12px] text-fg-muted">
            <Link href="/dashboard/projects" className="hover:text-fg">
              Projekty
            </Link>
            <span className="mx-1 text-fg-subtle">/</span>
            {project.name}
          </span>
        }
        actions={
          <Button variant="secondary">Nowe zlecenie w projekcie</Button>
        }
      />

      <div className="border-b border-border px-5 py-4">
        <h2 className="m-0 text-[18px] font-medium tracking-[-0.02em]">
          {project.name}
        </h2>
        <p className="mt-1 text-[13px] text-fg-muted">
          {project.customer} · {project.city} · koniec {shortDate(project.endOn)}{" "}
          · kierownik {project.manager}
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <Badge tone="accent">{moneyPln(project.net)}</Badge>
          <Badge>Postęp {project.progress}%</Badge>
          <Badge tone={project.marginForecast < project.marginPlan ? "warning" : "success"}>
            Marża {percent(project.marginPlan)} → {percent(project.marginForecast)}
          </Badge>
        </div>
      </div>

      <div className="grid gap-4 p-4 lg:grid-cols-[minmax(0,1fr)_320px]">
        <section className="rounded-[10px] bg-bg-elevated p-3">
          <h3 className="m-0 mb-3 text-[13px] font-medium">Harmonogram</h3>
          <div className="flex flex-col gap-2">
            {stages.map((stage) => (
              <div key={stage.name} className="flex items-center gap-3">
                <StatusDot
                  tone={
                    stage.state === "done"
                      ? "success"
                      : stage.state === "active"
                        ? "accent"
                        : "muted"
                  }
                />
                <span className="w-48 ell text-[13px]">{stage.name}</span>
                <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-bg">
                  <div
                    className={
                      stage.state === "done"
                        ? "h-full bg-success"
                        : stage.state === "active"
                          ? "h-full bg-accent"
                          : "h-full bg-transparent"
                    }
                    style={{ width: `${stage.progress}%` }}
                  />
                </div>
                <span className="w-10 tabular text-right text-[12px] text-fg-muted">
                  {stage.state === "done" ? "gotowe" : `${stage.progress}%`}
                </span>
              </div>
            ))}
          </div>
        </section>

        <aside className="flex flex-col gap-3">
          <section className="rounded-[10px] bg-bg-elevated p-3">
            <h3 className="m-0 mb-2 text-[13px] font-medium">Najbliższe dni</h3>
            <ul className="m-0 flex list-none flex-col gap-2 p-0 text-[13px] text-fg-muted">
              <li>Montaż piętro 3, pokoje 301–308</li>
              <li>Dostawa sterowników · wt 24 lis</li>
              <li>Narada z hotelem · czw 26 lis 10:00</li>
            </ul>
          </section>
          <section className="rounded-[10px] bg-bg-elevated p-3">
            <h3 className="m-0 mb-2 text-[13px] font-medium">Powiązane</h3>
            <ul className="m-0 flex list-none flex-col gap-1.5 p-0 text-[13px]">
              <li className="text-fg-muted">Szansa SZ-0142</li>
              <li className="text-fg-muted">Oferta OF-2026-097 v2</li>
              <li className="text-fg-muted">Umowa UW-2026-014</li>
              <li className="text-fg-muted">Obiekt OB-0611</li>
            </ul>
          </section>
        </aside>
      </div>
    </div>
  );
}
