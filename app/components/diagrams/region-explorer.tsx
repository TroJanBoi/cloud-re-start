"use client";

import { useState } from "react";

const zones = ["AZ a", "AZ b", "AZ c"];
const dataCenters = [1, 2];

const scenarios = [
  {
    name: "ปกติ",
    isDown: () => false,
    detail: "Application มีสำเนารันอยู่ทั้งสาม AZ ช่วยกันรับผู้ใช้",
  },
  {
    name: "Data center ล่มหนึ่งแห่ง",
    isDown: (zone: number, center: number) => zone === 0 && center === 1,
    detail:
      "กระทบเฉพาะสิ่งที่อยู่ในตึกนั้น AZ อื่นไม่ได้ใช้ไฟหรือเครือข่ายร่วมกัน จึงทำงานต่อได้",
  },
  {
    name: "ล่มทั้ง AZ",
    isDown: (zone: number) => zone === 0,
    detail:
      "อีกสอง AZ รับผู้ใช้แทน ระบบยังเปิดอยู่ แต่ถ้าวางทุกอย่างไว้ใน AZ a แห่งเดียว ระบบจะล่มทั้งหมด",
  },
];

export function RegionExplorer() {
  const [current, setCurrent] = useState(0);
  const scenario = scenarios[current];

  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface">
      <ul className="grid gap-2 bg-sky p-4 sm:grid-cols-3">
        {scenarios.map(({ name }, index) => (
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
        <div className="rounded-xl border-2 border-line p-4">
          <p className="font-bold">Region</p>
          <div className="mt-3 grid gap-3 sm:grid-cols-3">
            {zones.map((zone, zoneIndex) => (
              <div key={zone} className="rounded-lg border-2 border-dashed border-accent p-3">
                <p className="font-semibold">{zone}</p>
                <div className="mt-2 space-y-2">
                  {dataCenters.map((center, centerIndex) => {
                    const down = scenario.isDown(zoneIndex, centerIndex);
                    return (
                      <p
                        key={center}
                        className={`flex justify-between gap-2 rounded-md px-3 py-2 text-sm transition-colors ${down ? "border-2 border-dashed border-muted text-muted" : "border-2 border-accent bg-accent text-on-accent"}`}
                      >
                        <span>Data center {center}</span>
                        <span>{down ? "ล่ม" : "ทำงาน"}</span>
                      </p>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
        <p aria-live="polite" className="mt-5 sm:min-h-14">
          {scenario.detail}
        </p>
      </div>
    </div>
  );
}
