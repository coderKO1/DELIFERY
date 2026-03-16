import type { ReactNode } from "react";

export const PageShell = ({ title, subtitle, children }: { title: string; subtitle: string; children: ReactNode }) => (
  <main className="mx-auto min-h-screen w-full max-w-6xl px-4 py-8 sm:px-8 sm:py-12">
    <header className="mb-8 space-y-2">
      <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h1>
      <p className="text-sm text-zinc-500 sm:text-base">{subtitle}</p>
    </header>
    {children}
  </main>
);
