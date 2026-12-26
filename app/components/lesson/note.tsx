import type { ReactNode } from "react";

export function Note({ title, children }: { title: string; children: ReactNode }) {
  return (
    <aside className="rounded-xl bg-accent-soft px-5 py-4">
      <p className="font-semibold">{title}</p>
      <p className="mt-1">{children}</p>
    </aside>
  );
}
