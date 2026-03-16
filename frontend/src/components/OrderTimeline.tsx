import type { OrderStatus } from "@/types";

const steps: OrderStatus[] = ["PENDING", "ACCEPTED", "SHOPPING", "IN_TRANSIT", "DELIVERED"];

export const OrderTimeline = ({ status }: { status: OrderStatus }) => {
  const activeIndex = steps.indexOf(status);

  return (
    <div className="card p-6">
      <h3 className="text-lg font-medium">Order timeline</h3>
      <ol className="mt-6 space-y-4">
        {steps.map((step, index) => {
          const active = index <= activeIndex;
          return (
            <li key={step} className="flex items-center gap-3">
              <span className={`h-3 w-3 rounded-full ${active ? "bg-zinc-900" : "bg-zinc-300"}`} />
              <p className={`text-sm ${active ? "text-zinc-900" : "text-zinc-500"}`}>{step.replace("_", " ")}</p>
            </li>
          );
        })}
      </ol>
    </div>
  );
};
