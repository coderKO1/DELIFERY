import { GroceryListEditor } from "@/components/GroceryListEditor";
import { PageShell } from "@/components/PageShell";

export default function RequestPage() {
  return (
    <PageShell title="Request groceries" subtitle="Choose store, add items, and set your preferred delivery window.">
      <div className="grid gap-4 lg:grid-cols-2">
        <GroceryListEditor />
        <div className="card p-6">
          <h3 className="text-lg font-medium">Order details</h3>
          <div className="mt-4 space-y-3">
            <input className="w-full rounded-2xl border border-zinc-200 p-3" placeholder="Store name" />
            <input className="w-full rounded-2xl border border-zinc-200 p-3" placeholder="Delivery address" />
            <input className="w-full rounded-2xl border border-zinc-200 p-3" type="datetime-local" />
            <input className="w-full rounded-2xl border border-zinc-200 p-3" placeholder="Shopping list photo URL" />
            <button className="w-full rounded-full bg-zinc-900 py-3 text-sm text-white">Submit request</button>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
