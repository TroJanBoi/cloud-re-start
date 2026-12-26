"use client";

import { Fragment, useState } from "react";

const nodes = [
  { id: "browser", name: "Browser", place: "เครื่องผู้ใช้" },
  { id: "web", name: "Web server", place: "รับคำขอ" },
  { id: "app", name: "Web application", place: "ประมวลผล" },
  { id: "db", name: "Database server", place: "เก็บข้อมูล" },
] as const;

type NodeId = (typeof nodes)[number]["id"];

/** active เรียงตามทิศทางการส่งข้อมูล จากผู้ส่งไปผู้รับ */
type Step = { title: string; detail: string; active: NodeId[] };

const nodeIndex = (id: NodeId) => nodes.findIndex((node) => node.id === id);

export function RequestFlow({ steps }: { steps: Step[] }) {
  const [current, setCurrent] = useState(0);
  const step = steps[current];
  const goesBack = nodeIndex(step.active[0]) > nodeIndex(step.active[1]);

  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface">
      <div className="flex flex-col items-stretch bg-sky p-5 md:flex-row md:items-center">
        {nodes.map((node, index) => {
          const isActive = step.active.includes(node.id);
          const previous = nodes[index - 1];
          const linkActive =
            isActive && previous !== undefined && step.active.includes(previous.id);
          return (
            <Fragment key={node.id}>
              {previous && (
                <svg
                  viewBox="0 0 24 24"
                  aria-hidden
                  className={`mx-auto my-1 size-7 shrink-0 md:mx-1 ${goesBack ? "-rotate-90 md:rotate-180" : "rotate-90 md:rotate-0"} ${linkActive ? "text-accent" : "text-muted opacity-30"}`}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M3 12h17M14 6l6 6-6 6" />
                </svg>
              )}
              <div
                className={`min-w-0 flex-1 rounded-lg border-2 bg-surface px-2 py-3 text-center transition-colors ${isActive ? "border-accent" : "border-line"}`}
              >
                <p className="text-sm leading-snug font-semibold">{node.name}</p>
                <p className="text-sm text-muted">{node.place}</p>
              </div>
            </Fragment>
          );
        })}
      </div>
      <div className="flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:justify-between">
        <div aria-live="polite" className="sm:min-h-24">
          <p className="text-lg font-bold">
            {current + 1}. {step.title}
          </p>
          <p className="mt-1 text-muted">{step.detail}</p>
        </div>
        <div className="flex shrink-0 gap-2">
          <button
            type="button"
            disabled={current === 0}
            onClick={() => setCurrent(current - 1)}
            className="rounded-full border border-line px-4 py-2 font-medium hover:border-accent disabled:opacity-40 disabled:hover:border-line"
          >
            ย้อนกลับ
          </button>
          <button
            type="button"
            onClick={() => setCurrent((current + 1) % steps.length)}
            className="rounded-full bg-accent px-4 py-2 font-semibold text-on-accent hover:opacity-90"
          >
            {current === steps.length - 1 ? "เริ่มใหม่" : "ขั้นถัดไป"}
          </button>
        </div>
      </div>
    </div>
  );
}
