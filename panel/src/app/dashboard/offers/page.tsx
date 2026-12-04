import Link from "next/link";
import { Plus } from "lucide-react";
import { PageHeader, TabLink } from "@/components/page-chrome";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { StatusDot } from "@/components/status-dot";
import { moneyPlnExact, percent, shortDate } from "@/lib/format";
import { offers, offerStateLabel, type OfferRow } from "@/lib/synthetic-data";

const tone: Record<OfferRow["state"], "muted" | "accent" | "success" | "warning"> = {
  draft: "muted",
  sent: "accent",
  accepted: "success",
  expired: "warning",
};

export default async function OffersPage({
  searchParams,
}: {
  searchParams: Promise<{ state?: string; empty?: string }>;
}) {
  const { state = "active", empty } = await searchParams;
  const filtered =
    empty === "1"
      ? []
      : offers.filter((o) => {
          if (state === "all") return true;
          if (state === "archived") return o.state === "expired";
          return o.state !== "expired";
        });

  return (
    <div className="flex min-h-full flex-col">
      <PageHeader
        title="Oferty"
        meta={<span className="text-[12px] text-fg-subtle">Sprzedaż</span>}
        actions={
          <Button>
            <Plus size={14} />
            Nowa oferta
          </Button>
        }
        tabs={
          <>
            <TabLink
              href="/dashboard/offers?state=active"
              active={state === "active"}
            >
              Aktywne
            </TabLink>
            <TabLink
              href="/dashboard/offers?state=archived"
              active={state === "archived"}
            >
              Archiwum
            </TabLink>
            <TabLink href="/dashboard/offers?state=all" active={state === "all"}>
              Wszystkie
            </TabLink>
          </>
        }
      />

      {filtered.length === 0 ? (
        <EmptyState
          title="Brak ofert w tym widoku"
          description={
            state === "archived"
              ? "Zarchiwizowane oferty pojawią się tutaj."
              : "Utwórz ofertę dla klienta i przygotuj kalkulację."
          }
          action={
            <Button variant="secondary" className="mt-2">
              Nowa oferta
            </Button>
          }
        />
      ) : (
        <>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[800px] border-collapse text-left">
              <thead>
                <tr className="border-b border-border text-[12px] text-fg-muted">
                  <th className="px-4 py-2 font-medium">Oferta</th>
                  <th className="px-3 py-2 font-medium">Klient</th>
                  <th className="px-3 py-2 font-medium">Status</th>
                  <th className="px-3 py-2 font-medium">Marża</th>
                  <th className="px-3 py-2 font-medium">Wartość netto</th>
                  <th className="px-4 py-2 font-medium">Ważna do</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((row) => (
                  <tr
                    key={row.id}
                    className="h-9 border-b border-border hover:bg-bg-elevated/60"
                  >
                    <td className="px-4">
                      <Link
                        href={`/dashboard/offers?highlight=${row.id}`}
                        className="ell font-medium hover:text-accent"
                      >
                        {row.number}
                      </Link>
                      <div className="ell text-[12px] text-fg-muted">
                        {row.title}
                      </div>
                      <div className="text-[12px] text-fg-subtle">
                        {row.workType}
                      </div>
                    </td>
                    <td className="px-3">{row.customer}</td>
                    <td className="px-3">
                      <span className="inline-flex items-center gap-1.5 text-[12px]">
                        <StatusDot tone={tone[row.state]} />
                        {offerStateLabel[row.state]}
                      </span>
                    </td>
                    <td className="px-3 tabular text-fg-muted">
                      {row.margin == null ? "—" : percent(row.margin)}
                    </td>
                    <td className="px-3">
                      <div className="tabular font-medium">
                        {moneyPlnExact(row.net)}
                      </div>
                      <div className="tabular text-[12px] text-fg-muted">
                        {moneyPlnExact(row.gross)} brutto
                      </div>
                    </td>
                    <td className="px-4 text-fg-muted">
                      {shortDate(row.validUntil)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex items-center justify-between px-4 py-3 text-[12px] text-fg-muted">
            <span>
              Wyniki: {filtered.length} · PLN · zaakceptowane: wybrany wariant
            </span>
            <Badge tone="muted">Dane syntetyczne</Badge>
          </div>
        </>
      )}
    </div>
  );
}
