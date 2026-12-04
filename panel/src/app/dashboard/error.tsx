"use client";

import { Button } from "@/components/ui/button";

export default function DashboardError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex min-h-[40vh] flex-col items-start justify-center gap-3 px-5">
      <h2 className="m-0 text-[15px] font-medium">Nie udało się wczytać widoku</h2>
      <p className="m-0 max-w-md text-[13px] text-fg-muted">
        {error.message || "Wystąpił nieoczekiwany błąd panelu."}
      </p>
      <Button type="button" onClick={reset}>
        Spróbuj ponownie
      </Button>
    </div>
  );
}
