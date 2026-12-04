import { PageHeader } from "@/components/page-chrome";
import { EmptyState } from "@/components/ui/empty-state";
import { inboxItems } from "@/lib/synthetic-data";

export default function NotificationsPage() {
  return (
    <div className="flex min-h-full flex-col">
      <PageHeader title="Skrzynka" />
      {inboxItems.length === 0 ? (
        <EmptyState
          title="Skrzynka jest pusta"
          description="Nowe wiadomości z e-maila, portalu i formularzy pojawią się tutaj."
        />
      ) : (
        <ul className="m-0 list-none divide-y divide-border p-0">
          {inboxItems.map((item) => (
            <li key={item.id} className="flex flex-col gap-1 px-5 py-3">
              <div className="flex items-center gap-2 text-[12px] text-fg-subtle">
                <span>{item.code}</span>
                <span>·</span>
                <span>{item.customer}</span>
              </div>
              <div className="font-medium">{item.title}</div>
              <div className="text-fg-muted">{item.detail}</div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
