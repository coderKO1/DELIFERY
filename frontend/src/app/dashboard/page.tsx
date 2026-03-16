import { PageShell } from "@/components/PageShell";
import { DeliveryStatusIndicator } from "@/components/DeliveryStatusIndicator";

export default function DashboardPage() {
  return (
    <PageShell title="Dashboard" subtitle="Monitor active deliveries, quick actions, and recommendations.">
      <div className="grid gap-4 lg:grid-cols-3">
        <DeliveryStatusIndicator status="IN_TRANSIT" />
        <div className="card p-5"><p className="text-sm text-zinc-500">Wallet balance</p><p className="mt-2 text-2xl font-semibold">$128.50</p></div>
        <div className="card p-5"><p className="text-sm text-zinc-500">Repeat last order</p><button className="mt-2 rounded-full bg-zinc-900 px-4 py-2 text-sm text-white">Reorder now</button></div>
      </div>
    </PageShell>
  );
}
