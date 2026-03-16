import Link from "next/link";
import { PageShell } from "@/components/PageShell";

export default function LoginPage() {
  return (
    <PageShell title="Welcome back" subtitle="Login with email or Google.">
      <div className="card mx-auto max-w-md p-6">
        <form className="space-y-4">
          <input className="w-full rounded-2xl border border-zinc-200 p-3" placeholder="Email" type="email" />
          <input className="w-full rounded-2xl border border-zinc-200 p-3" placeholder="Password" type="password" />
          <button className="w-full rounded-full bg-zinc-900 py-3 text-sm text-white">Login</button>
          <button type="button" className="w-full rounded-full border border-zinc-200 py-3 text-sm">Continue with Google</button>
        </form>
        <p className="mt-4 text-sm text-zinc-500">No account? <Link href="/signup" className="text-zinc-900">Sign up</Link></p>
      </div>
    </PageShell>
  );
}
