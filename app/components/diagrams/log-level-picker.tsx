"use client";

import { useState } from "react";

const levels = [
  { name: "EMERGENCY", detail: "ระบบใช้งานไม่ได้" },
  { name: "ALERT", detail: "ต้องแก้ทันที" },
  { name: "CRITICAL", detail: "ผิดพลาดร้ายแรง" },
  { name: "ERROR", detail: "ผิดพลาด แต่ระบบยังไปต่อได้" },
  { name: "WARN", detail: "ยังไม่พัง แต่ควรดู" },
  { name: "NOTICE", detail: "ปกติ แต่สำคัญพอให้จด" },
  { name: "INFO", detail: "เหตุการณ์ทั่วไป" },
  { name: "DEBUG", detail: "รายละเอียดไว้หาบั๊ก" },
];

/** เลือกระดับแล้วดูว่าข้อความไหนถูกบันทึกบ้าง */
export function LogLevelPicker() {
  const [selected, setSelected] = useState(4);

  return (
    <div className="rounded-2xl border border-line bg-surface p-5 sm:p-6">
      <p>กดเลือกระดับที่ตั้งไว้ แถวสีเข้มคือข้อความที่จะถูกบันทึก</p>
      <ol className="mt-4 space-y-1.5">
        {levels.map(({ name, detail }, index) => {
          const isLogged = index <= selected;
          return (
            <li key={name}>
              <button
                type="button"
                aria-pressed={index === selected}
                onClick={() => setSelected(index)}
                className={`flex w-full flex-wrap items-baseline gap-x-4 rounded-lg px-4 py-2 text-left transition-colors ${isLogged ? "bg-accent text-on-accent" : "bg-accent-soft"}`}
              >
                <span className="w-4 font-bold">{index}</span>
                <span className="w-28 font-semibold">{name}</span>
                <span className="min-w-0 flex-1 basis-40">{detail}</span>
                {index === selected && <span className="font-semibold">ตั้งไว้ที่นี่</span>}
              </button>
            </li>
          );
        })}
      </ol>
      <p aria-live="polite" className="mt-4 font-medium">
        ตั้งไว้ที่ {levels[selected].name} จะบันทึกระดับ 0 ถึง {selected}
      </p>
    </div>
  );
}
