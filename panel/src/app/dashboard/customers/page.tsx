import { Building2, MapPin, Plus, Search } from "lucide-react";
import { PageHeader, TabLink } from "@/components/page-chrome";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { Input } from "@/components/ui/input";
import { customers } from "@/lib/synthetic-data";
import { shortDate } from "@/lib/format";

export default async function CustomersPage({
  searchParams,
}: {
  searchParams: Promise<{ kind?: string; view?: string; q?: string }>;
}) {
  const { kind = "company", view, q } = await searchParams;
  const query = (q ?? "").trim().toLowerCase();
  const archived = view === "archived";
  const rows = archived
    ? []
    : customers.filter((c) => {
        if (kind === "person" ? c.kind !== "person" : c.kind !== "company") {
          return false;
        }
        if (!query) return true;
        return (
          c.name.toLowerCase().includes(query) ||
          c.city.toLowerCase().includes(query) ||
          c.code.toLowerCase().includes(query)
        );
      });

  return (
    <div className="flex min-h-full flex-col">
      <PageHeader
        title="Firmy i osoby"
        meta={<span className="text-[12px] text-fg-subtle">Klienci</span>}
        actions={
          <Button>
            <Plus size={14} />
            Nowy klient
          </Button>
        }
        tabs={
          <>
            <TabLink
              href="/dashboard/customers?kind=company"
              active={kind === "company" && !archived}
            >
              Firmy
            </TabLink>
            <TabLink
              href="/dashboard/customers?kind=person"
              active={kind === "person" && !archived}
            >
              Osoby
            </TabLink>
            <TabLink
              href="/dashboard/customers?view=archived"
              active={archived}
            >
              Zarchiwizowane
            </TabLink>
          </>
        }
      />

      <div className="flex items-center gap-2 border-b border-border px-4 py-2">
        <div className="relative max-w-sm flex-1">
          <Search
            size={14}
            className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-fg-muted"
          />
          <form>
            <Input
              name="q"
              defaultValue={q}
              placeholder="Szukaj firmy, miasta lub kodu"
              className="pl-8"
              aria-label="Szukaj klientów"
            />
          </form>
        </div>
        <span className="tabular text-[12px] text-fg-subtle">
          {rows.length} wyników
        </span>
      </div>

      {rows.length === 0 ? (
        <EmptyState
          title="Brak klientów w tym widoku"
          description={
            archived
              ? "Zarchiwizowane rekordy pojawią się tutaj."
              : query
                ? "Zmień wyszukiwanie albo wyczyść filtr."
                : "Dodaj firmę lub osobę, żeby zacząć pracę CRM."
          }
          action={
            <Button variant="secondary" className="mt-2">
              Nowy klient
            </Button>
          }
        />
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] border-collapse text-left">
            <thead>
              <tr className="border-b border-border text-[12px] text-fg-muted">
                <th className="px-4 py-2 font-medium">
                  <span className="inline-flex items-center gap-1.5">
                    <Building2 size={14} className="text-accent" />
                    Firma
                  </span>
                </th>
                <th className="px-3 py-2 font-medium">Kategoria</th>
                <th className="px-3 py-2 font-medium">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin size={14} />
                    Miasto
                  </span>
                </th>
                <th className="px-3 py-2 font-medium">Urządzenia</th>
                <th className="px-3 py-2 font-medium">Umowy</th>
                <th className="px-3 py-2 font-medium">Kontakt</th>
                <th className="px-4 py-2 font-medium">Opiekun</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr
                  key={row.id}
                  className="h-9 border-b border-border hover:bg-bg-elevated/60"
                >
                  <td className="px-4">
                    <div className="flex min-w-0 flex-col">
                      <span className="ell font-medium">{row.name}</span>
                      <span className="tabular text-[12px] text-fg-subtle">
                        {row.code}
                      </span>
                    </div>
                  </td>
                  <td className="px-3">
                    <Badge>{row.category}</Badge>
                  </td>
                  <td className="px-3 text-fg-muted">{row.city}</td>
                  <td className="px-3 tabular">{row.devices}</td>
                  <td className="px-3 tabular">{row.contracts || "—"}</td>
                  <td className="px-3 text-fg-muted">
                    {row.lastContact ? shortDate(row.lastContact) : "—"}
                  </td>
                  <td className="px-4">
                    {row.owner ? (
                      <span className="inline-flex size-5 items-center justify-center rounded-full bg-bg-elevated text-[10px] font-medium">
                        {row.owner}
                      </span>
                    ) : (
                      <span className="text-fg-subtle">—</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
