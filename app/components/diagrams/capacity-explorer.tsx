"use client";

import { useState } from "react";

/** จำนวนเครื่องที่ต้องใช้ในแต่ละชั่วโมงของวัน เป็นค่าสมมติ */
const demand = [2, 1, 1, 2, 4, 5, 6, 5, 7, 9, 6, 3];
const tallest = 10;

const plans = [
  {
    name: "ซื้อเผื่อไว้มาก",
    capacity: () => 10,
    detail: "รับไหวทั้งวัน แต่เครื่องส่วนใหญ่ว่าง เงินที่จ่ายไปจึงเสียเปล่า",
  },
  {
    name: "ซื้อพอประมาณ",
    capacity: () => 5,
    detail: "จ่ายน้อยลง แต่ช่วงคนเข้ามากเครื่องไม่พอ ผู้ใช้บางส่วนจึงใช้งานไม่ได้",
  },
  {
    name: "ปรับตามจริงบน cloud",
    capacity: (need: number) => need,
    detail: "เพิ่มและลดเครื่องตามคนใช้ ไม่มีเครื่องว่างและไม่มีช่วงที่เครื่องไม่พอ",
  },
];

const kinds = {
  used: { label: "ใช้งานอยู่", className: "bg-accent" },
  idle: { label: "จ่ายแต่ไม่ได้ใช้", className: "border-2 border-line bg-accent-soft" },
  missing: { label: "เครื่องไม่พอ", className: "border-2 border-dashed border-accent" },
};

type Kind = keyof typeof kinds;

export function CapacityExplorer() {
  const [current, setCurrent] = useState(0);
  const plan = plans[current];

  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface">
      <ul className="grid gap-2 bg-sky p-4 sm:grid-cols-3">
        {plans.map(({ name }, index) => (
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
      <div className="p-5 sm:p-6">
        <p aria-live="polite" className="sm:min-h-14">
          {plan.detail}
        </p>
        <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
          {Object.values(kinds).map(({ label, className }) => (
            <li key={label} className="flex items-center gap-2">
              <span aria-hidden className={`size-4 rounded-sm ${className}`} />
              {label}
            </li>
          ))}
        </ul>
        <div aria-hidden className="mt-5 flex h-48 items-end gap-1.5 border-b border-line sm:gap-3">
          {demand.map((need, index) => {
            const capacity = plan.capacity(need);
            const parts: [Kind, number][] = [
              ["missing", need - capacity],
              ["idle", capacity - need],
              ["used", Math.min(need, capacity)],
            ];
            return (
              <div
                key={index}
                title={`${index * 2}:00 น. ต้องใช้ ${need} เครื่อง มี ${capacity} เครื่อง`}
                className="flex h-full flex-1 flex-col justify-end gap-0.5"
              >
                {parts.map(
                  ([kind, amount]) =>
                    amount > 0 && (
                      <div
                        key={kind}
                        className={`first:rounded-t-sm ${kinds[kind].className}`}
                        style={{ height: `${(amount / tallest) * 100}%` }}
                      />
                    ),
                )}
              </div>
            );
          })}
        </div>
        <div aria-hidden className="mt-2 flex justify-between text-sm text-muted">
          <span>เที่ยงคืน</span>
          <span>เที่ยงวัน</span>
          <span>เที่ยงคืน</span>
        </div>
        <p className="mt-3 text-sm text-muted">
          ความสูงคือจำนวนเครื่อง ตัวเลขสมมติขึ้นเพื่อให้เห็นภาพ
        </p>
      </div>
    </div>
  );
}
