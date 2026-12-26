"use client";

import { useState } from "react";

/** ลบไฟล์ต้นฉบับแล้วดูว่า hard link กับ symbolic link ต่างกันอย่างไร */
export function LinkExplorer() {
  const [isDeleted, setIsDeleted] = useState(false);
  const names = [
    {
      name: "song.mp4",
      kind: "ชื่อเดิม",
      target: isDeleted ? "ถูกลบแล้ว" : "ชี้ไปที่ inode 24317",
      works: !isDeleted,
    },
    {
      name: "hard.mp4",
      kind: "Hard link",
      target: "ชี้ไปที่ inode 24317",
      works: true,
    },
    {
      name: "soft.mp4",
      kind: "Symbolic link",
      target: isDeleted ? "ชี้ไปที่ชื่อ song.mp4 ซึ่งไม่มีแล้ว" : "ชี้ไปที่ชื่อ song.mp4",
      works: !isDeleted,
    },
  ];

  return (
    <div className="rounded-2xl border border-line bg-surface p-5 sm:p-6">
      <div aria-live="polite">
        <ul className="grid gap-3 sm:grid-cols-3">
          {names.map(({ name, kind, target, works }) => (
            <li
              key={name}
              className={`rounded-xl border-2 p-4 ${works ? "border-accent" : "border-dashed border-line text-muted"}`}
            >
              <p className="text-sm text-muted">{kind}</p>
              <p className="text-lg font-bold">{name}</p>
              <p className="mt-1">{target}</p>
              <p className="mt-3 font-semibold">{works ? "เปิดได้" : "เปิดไม่ได้"}</p>
            </li>
          ))}
        </ul>
        <div className="mt-3 rounded-xl bg-accent-soft p-4 text-center">
          <p className="font-bold">inode 24317 และข้อมูลของไฟล์</p>
          <p className="mt-1 sm:min-h-6">
            {isDeleted
              ? "ข้อมูลยังอยู่ เพราะยังมี hard link ชี้มาหนึ่งชื่อ"
              : "ตอนนี้มีสองชื่อชี้มาที่นี่โดยตรง"}
          </p>
        </div>
      </div>
      <button
        type="button"
        onClick={() => setIsDeleted(!isDeleted)}
        className="mt-5 rounded-full bg-accent px-5 py-2 font-semibold text-on-accent hover:opacity-90"
      >
        {isDeleted ? "สร้างใหม่ทั้งหมด" : "rm song.mp4"}
      </button>
    </div>
  );
}
