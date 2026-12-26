"use client";

import { useState } from "react";
import { RichText } from "@/components/lesson/rich-text";

type Point = string | { term: string; description: string };

export type DetailItem = { name: string; summary: string; points: Point[] };

/** รายการชื่อด้านซ้าย กดแล้วดูรายละเอียดด้านขวา */
export function DetailExplorer({ items }: { items: DetailItem[] }) {
  const [current, setCurrent] = useState(0);
  const item = items[current];

  return (
    <div className="grid overflow-hidden rounded-2xl border border-line bg-surface md:grid-cols-[15rem_minmax(0,1fr)]">
      <ul className="flex flex-wrap gap-2 bg-sky p-4 md:flex-col">
        {items.map(({ name }, index) => (
          <li key={name}>
            <button
              type="button"
              aria-pressed={index === current}
              onClick={() => setCurrent(index)}
              className="w-full rounded-lg px-4 py-2 text-left font-semibold transition-colors hover:bg-surface aria-pressed:bg-accent aria-pressed:text-on-accent"
            >
              {name}
            </button>
          </li>
        ))}
      </ul>
      <div aria-live="polite" className="p-6 md:min-h-72">
        <h3 className="text-xl font-bold">{item.name}</h3>
        <p className="mt-1 text-lg font-medium"><RichText text={item.summary} /></p>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-muted">
          {item.points.map((point) =>
            typeof point === "string" ? (
              <li key={point}><RichText text={point} /></li>
            ) : (
              <li key={point.term}>
                <strong className="text-ink"><RichText text={point.term} /></strong> <RichText text={point.description} />
              </li>
            ),
          )}
        </ul>
      </div>
    </div>
  );
}
