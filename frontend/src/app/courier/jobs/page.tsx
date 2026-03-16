import { PageShell } from "@/components/PageShell";

const jobs = [
  { id: "R-101", distance: "1.2 km", payout: "$12.50" },
  { id: "R-102", distance: "2.8 km", payout: "$18.20" },
  { id: "R-103", distance: "0.9 km", payout: "$9.80" }
];

export default function CourierJobsPage() {
  return (
    <PageShell title="Courier jobs" subtitle="Nearby requests with estimated distance and payout.">
      <div className="space-y-3">
        {jobs.map((job) => (
          <article key={job.id} className="card flex flex-wrap items-center justify-between gap-3 p-5">
            <div>
              <p className="text-sm text-zinc-500">Request {job.id}</p>
              <p className="text-lg font-medium">{job.distance} away</p>
            </div>
            <div className="flex items-center gap-2">
              <p className="rounded-full bg-zinc-100 px-3 py-1 text-sm">{job.payout}</p>
              <button className="rounded-full bg-zinc-900 px-4 py-2 text-sm text-white">Accept</button>
            </div>
          </article>
        ))}
      </div>
    </PageShell>
  );
}
