import type { OrderStatus } from "@/types";

const labelMap: Record<OrderStatus, string> = {
  PENDING: "Finding courier",
  ACCEPTED: "Courier assigned",
  SHOPPING: "Shopping in progress",
  IN_TRANSIT: "On the way",
  DELIVERED: "Delivered"
};

export const DeliveryStatusIndicator = ({ status }: { status: OrderStatus }) => (
  <div className="card flex items-center justify-between p-5">
    <p className="text-sm text-zinc-500">Current status</p>
    <p className="rounded-full bg-zinc-900 px-3 py-1 text-sm text-white">{labelMap[status]}</p>
  </div>
);
