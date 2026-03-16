import { PageShell } from "@/components/PageShell";

export default function AdminPage() {
  return (
    <PageShell title="Admin dashboard" subtitle="Manage users, monitor orders, and resolve disputes.">
      <div className="grid gap-4 md:grid-cols-3">
        <div className="card p-5"><p className="text-sm text-zinc-500">Active users</p><p className="mt-2 text-2xl font-semibold">1,203</p></div>
        <div className="card p-5"><p className="text-sm text-zinc-500">Open disputes</p><p className="mt-2 text-2xl font-semibold">8</p></div>
        <div className="card p-5"><p className="text-sm text-zinc-500">Orders today</p><p className="mt-2 text-2xl font-semibold">427</p></div>
      </div>
    </PageShell>
  );
}
