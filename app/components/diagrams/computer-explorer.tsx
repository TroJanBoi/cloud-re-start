"use client";

import { useState } from "react";

type PartId = "motherboard" | "cpu" | "memory" | "storage" | "network";

type Part = {
  id: PartId;
  name: string;
  alias: string;
  role: string;
  facts: string[];
};

/** ตำแหน่งของแต่ละชิ้นบนแผง (grid 6 คอลัมน์) */
const placement: Record<PartId, string> = {
  cpu: "col-span-3 row-span-2",
  memory: "col-span-3 row-span-2",
  storage: "col-span-3",
  network: "col-span-3",
  motherboard: "col-span-6",
};

const boardOrder: PartId[] = ["cpu", "memory", "storage", "network", "motherboard"];

export function ComputerExplorer({ parts }: { parts: Part[] }) {
  const [selectedId, setSelectedId] = useState<PartId>("cpu");
  const selected = parts.find(({ id }) => id === selectedId) ?? parts[0];

  return (
    <div className="grid overflow-hidden rounded-2xl border border-line bg-surface md:grid-cols-2">
      <div className="grid auto-rows-[minmax(3.75rem,auto)] grid-cols-6 gap-3 bg-sky p-5">
        {boardOrder.map((id) => {
          const part = parts.find((candidate) => candidate.id === id);
          if (!part) return null;
          return (
            <button
              key={id}
              type="button"
              aria-pressed={id === selectedId}
              onClick={() => setSelectedId(id)}
              className={`${placement[id]} rounded-lg border-2 border-line bg-surface px-2 py-2 font-semibold transition-colors hover:border-accent aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:text-on-accent`}
            >
              {part.name}
            </button>
          );
        })}
      </div>
      <div aria-live="polite" className="p-6 md:min-h-80">
        <h3 className="text-xl font-bold">{selected.name}</h3>
        <p className="text-sm text-muted">เรียกอีกอย่างว่า {selected.alias}</p>
        <p className="mt-4 font-medium">{selected.role}</p>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted">
          {selected.facts.map((fact) => (
            <li key={fact}>{fact}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
