import { PageShell } from "@/components/PageShell";

export default function ProfilePage() {
  return (
    <PageShell title="Profile" subtitle="Manage your info, addresses, and account preferences.">
      <div className="grid gap-4 md:grid-cols-2">
        <section className="card p-6">
          <h3 className="text-lg font-medium">Profile details</h3>
          <div className="mt-4 space-y-3">
            <input className="w-full rounded-2xl border border-zinc-200 p-3" defaultValue="Alex User" />
            <input className="w-full rounded-2xl border border-zinc-200 p-3" defaultValue="alex@email.com" />
            <button className="rounded-full bg-zinc-900 px-4 py-2 text-sm text-white">Save</button>
          </div>
        </section>
        <section className="card p-6">
          <h3 className="text-lg font-medium">Saved addresses</h3>
          <ul className="mt-4 space-y-2 text-sm text-zinc-600">
            <li>Home - 27 Lakeview St</li>
            <li>Work - 110 Main Ave</li>
          </ul>
        </section>
      </div>
    </PageShell>
  );
}
