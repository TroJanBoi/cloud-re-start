"use client";

import { useState } from "react";

type ModeId = "command" | "insert" | "ex" | "closed";

type Mode = {
  name: string;
  detail: string;
  keys: { label: string; to: ModeId }[];
};

const modes: Record<ModeId, Mode> = {
  command: {
    name: "Command mode",
    detail:
      "โหมดแรกที่เจอเมื่อเปิด Vim ปุ่มทุกปุ่มเป็นคำสั่ง เช่น dd ลบทั้งบรรทัด พิมพ์แล้วจึงไม่มีตัวหนังสือขึ้น",
    keys: [
      { label: "i", to: "insert" },
      { label: ":", to: "ex" },
    ],
  },
  insert: {
    name: "Insert mode",
    detail: "พิมพ์ข้อความได้ตามปกติ มุมล่างจะขึ้นคำว่า INSERT จะบันทึกต้องกด ESC ออกก่อน",
    keys: [{ label: "ESC", to: "command" }],
  },
  ex: {
    name: "Ex mode",
    detail: "มีเครื่องหมาย : ที่ล่างจอ รอรับคำสั่งบันทึกหรือออก",
    keys: [
      { label: "w แล้ว Enter", to: "command" },
      { label: "wq แล้ว Enter", to: "closed" },
      { label: "q! แล้ว Enter", to: "closed" },
      { label: "ESC", to: "command" },
    ],
  },
  closed: {
    name: "กลับมาที่ shell",
    detail: "ออกจาก Vim แล้ว ถ้าใช้ wq งานถูกบันทึก ถ้าใช้ q! สิ่งที่แก้จะถูกทิ้ง",
    keys: [{ label: "vim file.txt", to: "command" }],
  },
};

const modeIds = Object.keys(modes) as ModeId[];

export function VimModes() {
  const [current, setCurrent] = useState<ModeId>("command");
  const mode = modes[current];

  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface">
      <ol className="grid grid-cols-2 gap-2 bg-sky p-4 sm:grid-cols-4">
        {modeIds.map((id) => (
          <li
            key={id}
            aria-current={id === current ? "step" : undefined}
            className="rounded-lg border-2 border-line bg-surface px-2 py-2 text-center font-semibold transition-colors aria-[current]:border-accent aria-[current]:bg-accent aria-[current]:text-on-accent"
          >
            {modes[id].name}
          </li>
        ))}
      </ol>
      <div className="p-5 sm:p-6">
        <div aria-live="polite" className="sm:min-h-24">
          <p className="text-xl font-bold">{mode.name}</p>
          <p className="mt-1">{mode.detail}</p>
        </div>
        <p className="mt-4 text-sm text-muted">ลองกด</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {mode.keys.map(({ label, to }, index) => (
            <button
              key={index}
              type="button"
              onClick={() => setCurrent(to)}
              className="rounded-lg bg-accent px-5 py-2 font-mono font-semibold text-on-accent hover:opacity-90"
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
