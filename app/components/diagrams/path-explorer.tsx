"use client";

import { useState } from "react";

/** เรียงตามลำดับที่แสดงในต้นไม้ */
const folders = [
  "/",
  "/etc",
  "/home",
  "/home/mali",
  "/home/mali/docs",
  "/home/mali/docs/projects",
  "/home/somchai",
  "/var",
  "/var/log",
];

const segments = (path: string) => path.split("/").filter(Boolean);

function relativePath(from: string, to: string) {
  const start = segments(from);
  const end = segments(to);
  let shared = 0;
  while (shared < start.length && start[shared] === end[shared]) shared++;
  const up = start.slice(shared).map(() => "..");
  return [...up, ...end.slice(shared)].join("/") || ".";
}

/** เลือกโฟลเดอร์ปลายทางแล้วเทียบ absolute กับ relative path */
export function PathExplorer() {
  const [current, setCurrent] = useState("/home/mali");
  const [target, setTarget] = useState("/home/mali/docs/projects");
  const relative = relativePath(current, target);

  return (
    <div className="grid overflow-hidden rounded-2xl border border-line bg-surface md:grid-cols-2">
      <ul className="space-y-1 bg-sky p-4">
        {folders.map((path) => {
          const parts = segments(path);
          return (
            <li key={path} style={{ paddingLeft: `${parts.length * 1.25}rem` }}>
              <button
                type="button"
                aria-pressed={path === target}
                aria-label={path}
                onClick={() => setTarget(path)}
                className="flex w-full items-center justify-between gap-2 rounded-lg px-3 py-1.5 text-left font-semibold transition-colors hover:bg-surface aria-pressed:bg-accent aria-pressed:text-on-accent"
              >
                {parts.at(-1) ?? "/"}
                {path === current && <span className="text-sm font-medium">อยู่ที่นี่</span>}
              </button>
            </li>
          );
        })}
      </ul>
      <div className="p-5 sm:p-6">
        <div aria-live="polite" className="space-y-4">
          <div>
            <p className="text-sm text-muted">ตอนนี้อยู่ที่</p>
            <p className="font-mono font-semibold wrap-anywhere">{current}</p>
          </div>
          <div>
            <p className="text-sm text-muted">Absolute path</p>
            <p className="font-mono font-semibold wrap-anywhere">cd {target}</p>
          </div>
          <div>
            <p className="text-sm text-muted">Relative path</p>
            <p className="font-mono font-semibold wrap-anywhere">cd {relative}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setCurrent(target)}
          className="mt-6 rounded-full bg-accent px-5 py-2 font-semibold text-on-accent hover:opacity-90"
        >
          ย้ายไปที่โฟลเดอร์นี้
        </button>
        <p className="mt-4 text-muted">
          เลือกปลายทางทางซ้าย แล้วลองย้าย จะเห็นว่า absolute path เหมือนเดิมเสมอ
          แต่ relative path เปลี่ยนตามที่ที่เราอยู่
        </p>
      </div>
    </div>
  );
}
