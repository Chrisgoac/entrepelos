import type { ReactNode } from 'react';

export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <main className="mx-auto max-w-3xl px-6 py-32">
      <h1 className="mb-8 font-display text-4xl text-cream">{title}</h1>
      <div className="space-y-4 text-sand">{children}</div>
    </main>
  );
}
