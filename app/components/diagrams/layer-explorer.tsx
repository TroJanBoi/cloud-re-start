"use client";

import { useState } from "react";

type LayerOption = {
  name: string;
  /** จำนวนชั้นนับจากบนสุดที่เราต้องดูแลเอง */
  managedByUs: number;
  detail: string;
};

type LayerExplorerProps = {
  /** เรียงจากชั้นบนสุดลงล่าง */
  layers: string[];
  options: LayerOption[];
  providerLabel?: string;
};

/** เลือกบริการแล้วดูว่าแต่ละชั้นใครเป็นคนดูแล */
export function LayerExplorer({
  layers,
  options,
  providerLabel = "ผู้ให้บริการดูแล",
}: LayerExplorerProps) {
  const [current, setCurrent] = useState(0);
  const option = options[current];

  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface">
      <ul className="grid grid-cols-2 gap-2 bg-sky p-4 sm:auto-cols-fr sm:grid-flow-col sm:grid-cols-none">
        {options.map(({ name }, index) => (
          <li key={name}>
            <button
              type="button"
              aria-pressed={index === current}
              onClick={() => setCurrent(index)}
              className="w-full rounded-lg px-3 py-2 font-semibold transition-colors hover:bg-surface aria-pressed:bg-accent aria-pressed:text-on-accent"
            >
              {name}
            </button>
          </li>
        ))}
      </ul>
      <div aria-live="polite" className="p-5 sm:p-6">
        <p className="sm:min-h-14">{option.detail}</p>
        <ol className="mt-5 space-y-1.5">
          {layers.map((layer, index) => {
            const isOurs = index < option.managedByUs;
            return (
              <li
                key={layer}
                className={`flex justify-between gap-4 rounded-lg px-4 py-2 transition-colors ${isOurs ? "bg-accent text-on-accent" : "bg-accent-soft"}`}
              >
                <span className="font-semibold">{layer}</span>
                <span className="shrink-0">{isOurs ? "เราดูแล" : providerLabel}</span>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
