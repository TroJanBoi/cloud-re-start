"use client";

import { useState } from "react";

const DISASTER_HOUR = 15;
const BACKUP_INTERVALS = [1, 4, 12, 24];
const RESTORE_HOURS = [1, 4, 8];

function Choices({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: number[];
  value: number;
  onChange: (value: number) => void;
}) {
  return (
    <div>
      <p className="font-semibold">{label}</p>
      <ul className="mt-2 flex flex-wrap gap-2">
        {options.map((option) => (
          <li key={option}>
            <button
              type="button"
              aria-pressed={option === value}
              onClick={() => onChange(option)}
              className="rounded-lg bg-surface px-3 py-2 font-semibold transition-colors hover:text-accent aria-pressed:bg-accent aria-pressed:text-on-accent"
            >
              {option} ชม.
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** เลือกความถี่ backup กับเวลากู้ แล้วดูว่าเสียข้อมูลและหยุดทำงานนานแค่ไหน */
export function RecoveryCalculator() {
  const [interval, setInterval] = useState(12);
  const [restore, setRestore] = useState(4);
  const lastBackup = Math.floor(DISASTER_HOUR / interval) * interval;
  const dataLoss = DISASTER_HOUR - lastBackup;
  const time = (hour: number) => `${String(hour).padStart(2, "0")}:00 น.`;

  const events = [
    { time: time(lastBackup), name: "Backup ล่าสุด", gap: `ข้อมูลหาย ${dataLoss} ชม.` },
    { time: time(DISASTER_HOUR), name: "ระบบล่ม", gap: `หยุดทำงาน ${restore} ชม.` },
    { time: time(DISASTER_HOUR + restore), name: "ระบบกลับมา", gap: "" },
  ];

  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface">
      <div className="grid gap-5 bg-sky p-5 sm:grid-cols-2 sm:p-6">
        <Choices label="Backup ทุก" options={BACKUP_INTERVALS} value={interval} onChange={setInterval} />
        <Choices label="ใช้เวลากู้" options={RESTORE_HOURS} value={restore} onChange={setRestore} />
      </div>
      <div aria-live="polite" className="p-5 sm:p-6">
        <ol className="flex flex-col sm:flex-row">
          {events.map(({ time, name, gap }) => (
            <li key={name} className={gap ? "sm:flex-1" : ""}>
              <div className="flex gap-4 sm:block">
                <div className="flex flex-col items-center sm:flex-row">
                  <span className="size-4 shrink-0 rounded-full bg-accent" />
                  {gap && <span className="w-1 flex-1 bg-accent-soft sm:h-1 sm:w-auto" />}
                </div>
                <div className="pb-5 sm:pt-2 sm:pr-4 sm:pb-0">
                  <p className="font-bold">{name}</p>
                  <p className="text-muted">{time}</p>
                  {gap && <p className="mt-1 font-semibold text-accent">{gap}</p>}
                </div>
              </div>
            </li>
          ))}
        </ol>
        <p className="mt-5">
          กรณีแย่ที่สุดคือล่มก่อน backup รอบถัดไปพอดี ข้อมูลจะหายได้เกือบ {interval} ชั่วโมง แผนนี้จึงรับได้เมื่อ RPO
          ตั้งไว้ {interval} ชั่วโมงขึ้นไป และ RTO ตั้งไว้ {restore} ชั่วโมงขึ้นไป
        </p>
      </div>
    </div>
  );
}
