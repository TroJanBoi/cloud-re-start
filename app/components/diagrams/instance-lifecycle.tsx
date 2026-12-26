"use client";

import { useState } from "react";

type StateId = "pending" | "running" | "stopping" | "stopped" | "shutting-down" | "terminated";

type InstanceState = {
  detail: string;
  compute: string;
  ebs: string;
  instanceStore: string;
  actions: { label: string; to: StateId }[];
};

const states: Record<StateId, InstanceState> = {
  pending: {
    detail: "AWS กำลังหาเครื่องจริงให้และบูต OS ยังเชื่อมต่อไม่ได้",
    compute: "ยังไม่คิดเงิน",
    ebs: "เก็บอยู่",
    instanceStore: "เริ่มจากว่างเปล่า",
    actions: [{ label: "บูตเสร็จ", to: "running" }],
  },
  running: {
    detail:
      "พร้อมใช้งานและเชื่อมต่อได้ การ reboot ไม่เปลี่ยนสถานะนี้ เครื่องยังอยู่บน host เดิมและใช้ IP เดิม",
    compute: "คิดเงินตามเวลาที่รัน",
    ebs: "เก็บอยู่",
    instanceStore: "เก็บอยู่ และอยู่รอดเมื่อ reboot",
    actions: [
      { label: "Stop", to: "stopping" },
      { label: "Terminate", to: "shutting-down" },
    ],
  },
  stopping: {
    detail: "กำลังปิดเครื่อง ทำได้เฉพาะ instance ที่ใช้ EBS เป็น root volume",
    compute: "หยุดคิดเงิน ยกเว้นกำลัง hibernate",
    ebs: "เก็บอยู่",
    instanceStore: "ข้อมูลหาย",
    actions: [{ label: "ปิดเสร็จ", to: "stopped" }],
  },
  stopped: {
    detail:
      "เหมือนปิดคอมพิวเตอร์ไว้ เปิดใหม่ได้ โดยปกติจะย้ายไป host ใหม่และได้ public IP ใหม่",
    compute: "ไม่คิดเงิน",
    ebs: "เก็บอยู่ และยังคิดค่าพื้นที่",
    instanceStore: "ข้อมูลหายไปแล้ว",
    actions: [
      { label: "Start", to: "pending" },
      { label: "Terminate", to: "shutting-down" },
    ],
  },
  "shutting-down": {
    detail: "กำลังลบเครื่อง ยกเลิกไม่ได้แล้ว",
    compute: "ไม่คิดเงิน",
    ebs: "ลบเฉพาะ volume ที่ตั้งให้ลบตามเครื่อง",
    instanceStore: "ข้อมูลหาย",
    actions: [{ label: "ลบเสร็จ", to: "terminated" }],
  },
  terminated: {
    detail: "ลบถาวร กู้คืนไม่ได้ ชื่อจะค้างอยู่ใน console อีกพักหนึ่งแล้วหายไปเอง",
    compute: "ไม่คิดเงิน",
    ebs: "root volume ถูกลบตามค่าเริ่มต้น",
    instanceStore: "ข้อมูลหาย",
    actions: [{ label: "Launch เครื่องใหม่", to: "pending" }],
  },
};

const stateIds = Object.keys(states) as StateId[];

export function InstanceLifecycle() {
  const [current, setCurrent] = useState<StateId>("pending");
  const state = states[current];
  const facts = [
    ["ค่าเครื่อง", state.compute],
    ["ข้อมูลใน EBS", state.ebs],
    ["ข้อมูลใน instance store", state.instanceStore],
  ];

  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface">
      <ol className="grid grid-cols-2 gap-2 bg-sky p-4 sm:grid-cols-3 lg:grid-cols-6">
        {stateIds.map((id) => (
          <li
            key={id}
            aria-current={id === current ? "step" : undefined}
            className="rounded-lg border-2 border-line bg-surface px-2 py-2 text-center text-sm font-semibold transition-colors aria-[current]:border-accent aria-[current]:bg-accent aria-[current]:text-on-accent"
          >
            {id}
          </li>
        ))}
      </ol>
      <div className="p-5 sm:p-6">
        <div aria-live="polite">
          <p className="text-xl font-bold">{current}</p>
          <p className="mt-1 sm:min-h-14">{state.detail}</p>
          <dl className="mt-4 grid gap-4 sm:min-h-24 sm:grid-cols-3">
            {facts.map(([term, value]) => (
              <div key={term} className="border-t-2 border-accent pt-2">
                <dt className="text-sm text-muted">{term}</dt>
                <dd className="font-medium">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="mt-5 flex flex-wrap gap-2">
          {state.actions.map(({ label, to }, index) => (
            <button
              key={index}
              type="button"
              onClick={() => setCurrent(to)}
              className="rounded-full bg-accent px-5 py-2 font-semibold text-on-accent hover:opacity-90"
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
