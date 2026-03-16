import { PageShell } from "@/components/PageShell";

export default function SignUpPage() {
  return (
    <PageShell title="Create account" subtitle="Join as customer, courier, or admin.">
      <div className="card mx-auto max-w-md p-6">
        <form className="space-y-4">
          <input className="w-full rounded-2xl border border-zinc-200 p-3" placeholder="Name" />
          <input className="w-full rounded-2xl border border-zinc-200 p-3" placeholder="Email" type="email" />
          <input className="w-full rounded-2xl border border-zinc-200 p-3" placeholder="Password" type="password" />
          <select className="w-full rounded-2xl border border-zinc-200 p-3">
            <option>CUSTOMER</option>
            <option>COURIER</option>
            <option>ADMIN</option>
          </select>
          <button className="w-full rounded-full bg-zinc-900 py-3 text-sm text-white">Create account</button>
        </form>
      </div>
    </PageShell>
  );
}
