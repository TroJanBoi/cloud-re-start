"use client";

import { useState } from "react";
import { RichText } from "@/components/lesson/rich-text";

type Requirement = { name: string; whenMissing: string };

type Scenario = { name: string; success: string; requirements: Requirement[] };

/** ปิดเงื่อนไขทีละข้อแล้วดูว่าเชื่อมต่อไม่ได้เพราะอะไร */
export function ConnectivityChecker({ scenarios }: { scenarios: Scenario[] }) {
  const [current, setCurrent] = useState(0);
  const [missing, setMissing] = useState<string[]>([]);
  const { requirements, success } = scenarios[current];
  const problems = requirements.filter(({ name }) => missing.includes(name));

  function toggle(name: string) {
    setMissing(
      missing.includes(name) ? missing.filter((item) => item !== name) : [...missing, name],
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface">
      <ul className="grid gap-2 bg-sky p-4 sm:grid-cols-2">
        {scenarios.map(({ name }, index) => (
          <li key={name}>
            <button
              type="button"
              aria-pressed={index === current}
              onClick={() => {
                setCurrent(index);
                setMissing([]);
              }}
              className="w-full rounded-lg px-3 py-2 font-semibold transition-colors hover:bg-surface aria-pressed:bg-accent aria-pressed:text-on-accent"
            >
              {name}
            </button>
          </li>
        ))}
      </ul>
      <div className="grid gap-6 p-5 sm:p-6 md:grid-cols-2">
        <ul className="space-y-2">
          {requirements.map(({ name }) => (
            <li key={name}>
              <label className="flex cursor-pointer gap-3 rounded-lg border border-line px-3 py-2 hover:border-accent">
                <input
                  type="checkbox"
                  checked={!missing.includes(name)}
                  onChange={() => toggle(name)}
                  className="mt-1.5 size-4 shrink-0 accent-accent"
                />
                <span>
                  <RichText text={name} />
                </span>
              </label>
            </li>
          ))}
        </ul>
        <div aria-live="polite">
          <p className="text-xl font-bold">
            {problems.length === 0 ? "เชื่อมต่อได้" : "เชื่อมต่อไม่ได้"}
          </p>
          {problems.length === 0 ? (
            <p className="mt-2 text-muted">{success}</p>
          ) : (
            <ul className="mt-2 list-disc space-y-2 pl-5 text-muted">
              {problems.map(({ name, whenMissing }) => (
                <li key={name}>
                  <RichText text={whenMissing} />
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
