import { PageHeader } from "@/components/page-chrome";
import { Badge } from "@/components/ui/badge";
import { company } from "@/lib/synthetic-data";

export default function SettingsPage() {
  return (
    <div className="flex min-h-full flex-col">
      <PageHeader title="Ustawienia" />
      <div className="max-w-xl space-y-4 p-5">
        <section className="rounded-[10px] bg-bg-elevated p-4">
          <h2 className="m-0 text-[13px] font-medium">Profil firmy</h2>
          <dl className="mt-3 grid grid-cols-[120px_1fr] gap-y-2 text-[13px]">
            <dt className="text-fg-muted">Nazwa</dt>
            <dd className="m-0">{company.name}</dd>
            <dt className="text-fg-muted">Miasto</dt>
            <dd className="m-0">{company.city}</dd>
            <dt className="text-fg-muted">Motyw</dt>
            <dd className="m-0 inline-flex items-center gap-2">
              Linear 2026
              <Badge tone="accent">wewnętrzny</Badge>
            </dd>
            <dt className="text-fg-muted">Typografia</dt>
            <dd className="m-0">Inter Variable · 13 px</dd>
          </dl>
        </section>
        <p className="m-0 text-[12px] text-fg-muted">
          Tokeny wizualne pochodzą z{" "}
          <code className="text-fg">hvac-baza-wiedzy/DESIGN.md</code>. Dane na
          ekranach są syntetyczne.
        </p>
      </div>
    </div>
  );
}
