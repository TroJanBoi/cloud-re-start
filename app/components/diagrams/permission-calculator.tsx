"use client";

import { useState } from "react";

const identities = [
  { name: "User", detail: "เจ้าของไฟล์" },
  { name: "Group", detail: "สมาชิกในกลุ่ม" },
  { name: "Other", detail: "คนอื่นทั้งหมด" },
];

const permissions = [
  { letter: "r", name: "Read", value: 4 },
  { letter: "w", name: "Write", value: 2 },
  { letter: "x", name: "Execute", value: 1 },
];

const presets = [
  { mode: "400", use: "ไฟล์กุญแจ .pem ที่ใช้ SSH มีแค่เจ้าของอ่านได้" },
  { mode: "600", use: "ไฟล์ส่วนตัว เจ้าของอ่านและแก้ได้คนเดียว" },
  { mode: "644", use: "ไฟล์ทั่วไป ทุกคนอ่านได้ แต่แก้ได้แค่เจ้าของ" },
  { mode: "744", use: "สคริปต์ที่เจ้าของรันได้คนเดียว คนอื่นอ่านได้" },
  { mode: "755", use: "โปรแกรมหรือโฟลเดอร์ที่ทุกคนใช้ได้ แต่แก้ได้แค่เจ้าของ" },
  { mode: "777", use: "ทุกคนทำได้ทุกอย่าง ควรเลี่ยง" },
];

const toDigits = (mode: string) => [...mode].map(Number);

/** กดเลือกสิทธิ์แล้วดูทั้งแบบตัวอักษรและแบบตัวเลข */
export function PermissionCalculator() {
  const [digits, setDigits] = useState(toDigits("754"));
  const mode = digits.join("");
  const symbolic = digits
    .map((digit) =>
      permissions.map(({ letter, value }) => (digit & value ? letter : "-")).join(""),
    )
    .join("");
  const preset = presets.find((item) => item.mode === mode);

  function toggle(target: number, value: number) {
    setDigits(digits.map((digit, index) => (index === target ? digit ^ value : digit)));
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface">
      <div className="grid gap-3 bg-sky p-4 sm:grid-cols-3">
        {identities.map(({ name, detail }, index) => (
          <fieldset key={name} className="rounded-xl bg-surface p-4">
            <legend className="sr-only">
              {name} {detail}
            </legend>
            <div aria-hidden className="flex items-start justify-between gap-2">
              <p>
                <span className="block text-lg font-bold">{name}</span>
                <span className="text-sm text-muted">{detail}</span>
              </p>
              <span className="text-3xl font-bold text-accent">{digits[index]}</span>
            </div>
            <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-1">
              {permissions.map(({ letter, name: permission, value }) => (
                <button
                  key={letter}
                  type="button"
                  aria-pressed={(digits[index] & value) > 0}
                  onClick={() => toggle(index, value)}
                  className="rounded-lg border border-line px-2 py-2 font-semibold transition-colors hover:border-accent aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:text-on-accent"
                >
                  {permission} {value}
                </button>
              ))}
            </div>
          </fieldset>
        ))}
      </div>
      <div className="p-5 sm:p-6">
        <div aria-live="polite">
          <p className="font-mono text-xl font-bold sm:text-2xl">chmod {mode} file</p>
          <p className="mt-1 font-mono text-lg">-{symbolic}</p>
          <p className="mt-2 text-muted sm:min-h-7">
            {preset?.use ?? "บวกเลขของสิทธิ์ที่เปิดไว้ในแต่ละช่อง จะได้ตัวเลขสามหลัก"}
          </p>
        </div>
        <p className="mt-5 text-sm text-muted">ค่าที่เจอบ่อย</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {presets.map((item) => (
            <button
              key={item.mode}
              type="button"
              aria-pressed={item.mode === mode}
              onClick={() => setDigits(toDigits(item.mode))}
              className="rounded-full border border-line px-4 py-1.5 font-semibold transition-colors hover:border-accent aria-pressed:border-accent aria-pressed:bg-accent-soft"
            >
              {item.mode}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
