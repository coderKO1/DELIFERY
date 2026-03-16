import { DeliveryStatusIndicator } from "@/components/DeliveryStatusIndicator";
import { MapTrackingWidget } from "@/components/MapTrackingWidget";
import { OrderTimeline } from "@/components/OrderTimeline";
import { PageShell } from "@/components/PageShell";

export default function TrackingPage() {
  return (
    <PageShell title="Order tracking" subtitle="Track your courier in real time with location updates.">
      <div className="space-y-4">
        <DeliveryStatusIndicator status="SHOPPING" />
        <MapTrackingWidget />
        <OrderTimeline status="SHOPPING" />
      </div>
    </PageShell>
  );
}
