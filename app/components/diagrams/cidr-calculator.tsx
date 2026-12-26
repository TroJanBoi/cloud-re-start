"use client";

import { useId, useState } from "react";

const MIN_PREFIX = 8;
const MAX_PREFIX = 30;

/** คืน undefined ถ้าไม่ใช่ IPv4 ที่ถูกต้อง */
function parseIp(text: string) {
  const parts = text.trim().split(".");
  if (parts.length !== 4) return undefined;
  if (!parts.every((part) => /^\d{1,3}$/.test(part) && Number(part) <= 255)) return undefined;
  return parts.reduce((total, part) => total * 256 + Number(part), 0);
}

const formatIp = (value: number) =>
  [24, 16, 8, 0].map((shift) => Math.floor(value / 2 ** shift) % 256).join(".");

/** ใส่ IP และเลื่อน prefix แล้วดูช่วง address ที่ได้ */
export function CidrCalculator() {
  const [text, setText] = useState("192.168.1.0");
  const [prefix, setPrefix] = useState(24);
  const id = useId();

  const ip = parseIp(text);
  const size = 2 ** (32 - prefix);
  const network = ip === undefined ? undefined : Math.floor(ip / size) * size;
  const isVpcSize = prefix >= 16 && prefix <= 28;

  const rows: [string, string][] =
    network === undefined
      ? []
      : [
          ["Subnet mask", formatIp(2 ** 32 - size)],
          ["Network address", formatIp(network)],
          ["Host แรกถึงสุดท้าย", `${formatIp(network + 1)} ถึง ${formatIp(network + size - 2)}`],
          ["Broadcast address", formatIp(network + size - 1)],
          ["จำนวน address", size.toLocaleString("en-US")],
          ["ใช้กับ host ได้ (ลบ 2)", (size - 2).toLocaleString("en-US")],
          [
            "ใช้ได้จริงใน AWS (ลบ 5)",
            isVpcSize ? (size - 5).toLocaleString("en-US") : "ใช้ไม่ได้ ต้องเป็น /16 ถึง /28",
          ],
        ];

  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface">
      <div className="grid gap-5 bg-sky p-5 sm:grid-cols-2">
        <div>
          <label htmlFor={`${id}-ip`} className="font-semibold">
            IP address
          </label>
          <input
            id={`${id}-ip`}
            value={text}
            onChange={(event) => setText(event.target.value)}
            inputMode="decimal"
            autoComplete="off"
            aria-invalid={ip === undefined}
            aria-describedby={ip === undefined ? `${id}-error` : undefined}
            className="mt-2 w-full rounded-lg border-2 border-line bg-surface px-3 py-2 font-mono text-lg focus:border-accent"
          />
        </div>
        <div>
          <label htmlFor={`${id}-prefix`} className="font-semibold">
            Prefix <span className="font-mono text-xl text-accent">/{prefix}</span>
          </label>
          <input
            id={`${id}-prefix`}
            type="range"
            min={MIN_PREFIX}
            max={MAX_PREFIX}
            value={prefix}
            onChange={(event) => setPrefix(Number(event.target.value))}
            className="mt-4 w-full accent-accent"
          />
        </div>
      </div>
      <div className="p-5 sm:p-6">
        {ip === undefined ? (
          <p id={`${id}-error`} role="alert">
            ใส่เลข 0 ถึง 255 สี่ชุดคั่นด้วยจุด เช่น 10.0.0.0
          </p>
        ) : (
          <>
            <p className="flex flex-wrap gap-x-3 gap-y-1 font-mono sm:text-lg" aria-hidden>
              {[0, 8, 16, 24].map((start) => (
                <span key={start}>
                  {ip
                    .toString(2)
                    .padStart(32, "0")
                    .slice(start, start + 8)
                    .split("")
                    .map((bit, index) => (
                      <span
                        key={index}
                        className={start + index < prefix ? "font-bold text-accent" : "text-muted"}
                      >
                        {bit}
                      </span>
                    ))}
                </span>
              ))}
            </p>
            <p className="mt-2 text-sm text-muted">
              ตัวเข้มคือ {prefix} บิตของเครือข่าย ตัวจางคือ {32 - prefix} บิตของ host
            </p>
            <dl className="mt-4 divide-y divide-line">
              {rows.map(([label, value]) => (
                <div key={label} className="py-2 sm:flex sm:justify-between sm:gap-4">
                  <dt className="text-muted">{label}</dt>
                  <dd className="font-semibold">{value}</dd>
                </div>
              ))}
            </dl>
          </>
        )}
      </div>
    </div>
  );
}
