import Link from "next/link";
import { PageHeader } from "@/components/page-chrome";
import { EmptyState } from "@/components/ui/empty-state";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/cn";

const labels: Record<string, string> = {
  leady: "Leady",
  szanse: "Szanse",
  obiekty: "Obiekty",
  urzadzenia: "Urządzenia",
  umowy: "Umowy",
  zgloszenia: "Zgłoszenia",
  zlecenia: "Zlecenia",
  planowanie: "Planowanie",
  przeglady: "Przeglądy",
  zadania: "Zadania",
  faktury: "Faktury",
  katalog: "Katalog",
  magazyn: "Magazyn",
  zakupy: "Zakupy",
  raporty: "Raporty",
};

export default async function SoonPage({
  params,
}: {
  params: Promise<{ module: string }>;
}) {
  const { module } = await params;
  const title = labels[module] ?? module;

  return (
    <div className="flex min-h-full flex-col">
      <PageHeader title={title} />
      <EmptyState
        title="Moduł w przygotowaniu"
        description={`Ekran „${title}” jest w mapie nawigacji CRM/ERP, ale w tym etapie Business OS ma działający pulpit, klientów, oferty i projekty.`}
        action={
          <Link
            href="/dashboard"
            className={cn(buttonVariants({ variant: "secondary" }), "mt-2")}
          >
            Wróć do Mój dzień
          </Link>
        }
      />
    </div>
  );
}
