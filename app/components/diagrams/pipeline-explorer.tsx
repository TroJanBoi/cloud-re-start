"use client";

import { useState } from "react";

type Stage = { command: string; detail: string; output: string };

/** กดทีละคำสั่งใน pipeline แล้วดูข้อมูลที่ออกมาจากขั้นนั้น */
export function PipelineExplorer({ stages }: { stages: Stage[] }) {
  const [current, setCurrent] = useState(0);
  const stage = stages[current];

  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface">
      <ol className="flex flex-col gap-2 bg-sky p-4 sm:flex-row sm:flex-wrap sm:items-center">
        {stages.map(({ command }, index) => (
          <li key={command} className="flex items-center gap-2">
            <span aria-hidden className={`font-mono text-xl font-bold ${index ? "" : "hidden"}`}>
              |
            </span>
            <button
              type="button"
              aria-pressed={index === current}
              onClick={() => setCurrent(index)}
              className="rounded-lg bg-surface px-4 py-2 text-left font-mono font-semibold transition-colors hover:text-accent aria-pressed:bg-accent aria-pressed:text-on-accent"
            >
              {command}
            </button>
          </li>
        ))}
      </ol>
      <div aria-live="polite" className="p-5 sm:min-h-72 sm:p-6">
        <p className="text-lg font-medium">{stage.detail}</p>
        <p className="mt-4 text-sm text-muted">ผลที่ออกจากขั้นนี้</p>
        <pre
          role="region"
          aria-label={`ผลของ ${stage.command}`}
          tabIndex={0}
          className="mt-1 overflow-x-auto font-mono text-sm leading-relaxed"
        >
          {stage.output}
        </pre>
      </div>
    </div>
  );
}
