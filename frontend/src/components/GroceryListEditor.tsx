export const GroceryListEditor = () => (
  <div className="card p-6">
    <h3 className="text-lg font-medium">Grocery list editor</h3>
    <textarea
      className="mt-4 h-40 w-full rounded-2xl border border-zinc-200 p-4 text-sm outline-none ring-zinc-300 transition focus:ring"
      placeholder="Add your items (e.g., 2x milk, 1kg apples, whole-grain bread...)"
    />
    <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-zinc-500">
      <span className="rounded-full bg-zinc-100 px-3 py-1">AI suggestions enabled</span>
      <span className="rounded-full bg-zinc-100 px-3 py-1">Voice input ready</span>
      <span className="rounded-full bg-zinc-100 px-3 py-1">Repeat order shortcut</span>
    </div>
  </div>
);
