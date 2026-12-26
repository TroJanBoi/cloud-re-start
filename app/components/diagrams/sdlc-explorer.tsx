"use client";

import { useState } from "react";

type Phase = { name: string; question: string; detail: string; output: string };

export function SdlcExplorer({ phases }: { phases: Phase[] }) {
  const [current, setCurrent] = useState(0);
  const phase = phases[current];

  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface">
      <ol className="flex flex-wrap gap-2 bg-sky p-5">
        {phases.map(({ name }, index) => (
          <li key={name}>
            <button
              type="button"
              aria-pressed={index === current}
              onClick={() => setCurrent(index)}
              className="rounded-full border-2 border-line bg-surface px-3.5 py-1.5 text-sm font-semibold transition-colors hover:border-accent aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:text-on-accent"
            >
              {index + 1}. {name}
            </button>
          </li>
        ))}
      </ol>
      <div aria-live="polite" className="p-6 sm:min-h-56">
        <h3 className="text-xl font-bold">{phase.name}</h3>
        <p className="mt-1 text-lg font-medium">{phase.question}</p>
        <p className="mt-3 text-muted">{phase.detail}</p>
        <p className="mt-4">
          <span className="font-semibold">ผลลัพธ์:</span> {phase.output}
        </p>
      </div>
    </div>
  );
}
