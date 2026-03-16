import Link from "next/link";
import { motion } from "framer-motion";
import { NotificationDropdown } from "@/components/NotificationDropdown";
import { ProductCard } from "@/components/ProductCard";

export default function LandingPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-8 sm:py-14">
      <nav className="mb-12 flex items-center justify-between">
        <h1 className="text-xl font-semibold tracking-tight">Delifery</h1>
        <div className="flex items-center gap-3">
          <NotificationDropdown />
          <Link href="/login" className="rounded-full bg-zinc-900 px-5 py-2 text-sm text-white">Login</Link>
        </div>
      </nav>

      <motion.section
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="card p-8 sm:p-12"
      >
        <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">Neighborhood delivery</p>
        <h2 className="mt-4 max-w-2xl text-4xl font-semibold leading-tight sm:text-6xl">
          Community-powered grocery delivery with trust built in.
        </h2>
        <p className="mt-5 max-w-xl text-zinc-600">
          Request groceries, match with nearby couriers, and track every step in real time with secure payments.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/request" className="rounded-full bg-zinc-900 px-6 py-3 text-sm text-white">Request groceries</Link>
          <Link href="/courier/jobs" className="rounded-full border border-zinc-200 px-6 py-3 text-sm">Become a courier</Link>
        </div>
      </motion.section>

      <section className="mt-8 grid gap-4 sm:grid-cols-3">
        <ProductCard name="Weekly grocery run" details="Milk, fruit, produce, pantry staples" price="Avg. $42" />
        <ProductCard name="Urgent item pickup" details="Medicine, batteries, essentials" price="Avg. $18" />
        <ProductCard name="Group neighborhood order" details="Bundle requests for lower fees" price="Save up to 20%" />
      </section>
    </main>
  );
}
