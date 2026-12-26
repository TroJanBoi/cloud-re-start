"use client";

import { useState } from "react";
import { RichText } from "@/components/lesson/rich-text";

type Stage = {
  layer: string;
  duty: string;
  unit: string;
  detail: string;
  /** ส่วนหัวที่ถูกห่อเพิ่มแล้ว นับจากชั้นนอกสุดเข้าไป */
  headers: string[];
};

const stages: Stage[] = [
  {
    layer: "7 Application",
    duty: "จุดที่โปรแกรมใช้เครือข่าย",
    unit: "ข้อมูล",
    detail: "Browser เตรียมคำขอหน้าเว็บด้วย HTTP ชั้นนี้คือที่อยู่ของ HTTP, DNS และ SMTP",
    headers: [],
  },
  {
    layer: "6 Presentation",
    duty: "แปลงรูปแบบและเข้ารหัส",
    unit: "ข้อมูล",
    detail: "ทำให้ข้อมูลอยู่ในรูปที่ปลายทางอ่านได้ และเข้ารหัสหรือถอดรหัสถ้าจำเป็น",
    headers: [],
  },
  {
    layer: "5 Session",
    duty: "แยกบทสนทนาของแต่ละโปรแกรม",
    unit: "ข้อมูล",
    detail: "ดูแลให้ข้อมูลของแต่ละโปรแกรมไม่ปนกัน",
    headers: [],
  },
  {
    layer: "4 Transport",
    duty: "ส่งให้ถึงโปรแกรมที่ถูกตัว",
    unit: "Segment",
    detail: "TCP หรือ UDP ใส่เลข port ต้นทางและปลายทาง ถ้าเป็น TCP จะมีเลขลำดับไว้เรียงข้อมูลด้วย",
    headers: ["TCP: port"],
  },
  {
    layer: "3 Network",
    duty: "หาเส้นทางข้ามเครือข่าย",
    unit: "Packet",
    detail: "ใส่ IP address ต้นทางและปลายทาง router อ่านชั้นนี้เพื่อเลือกทางไป",
    headers: ["IP: IP address", "TCP: port"],
  },
  {
    layer: "2 Data link",
    duty: "ส่งในเครือข่ายเดียวกัน",
    unit: "Frame",
    detail: "ใส่ MAC address ของอุปกรณ์ตัวถัดไป switch อ่านชั้นนี้เพื่อเลือกช่องที่จะส่งออก",
    headers: ["Ethernet: MAC address", "IP: IP address", "TCP: port"],
  },
  {
    layer: "1 Physical",
    duty: "ส่งเป็นสัญญาณจริง",
    unit: "Bit",
    detail: "แปลงทั้งก้อนเป็น 0 และ 1 แล้วส่งเป็นไฟฟ้า แสง หรือคลื่นวิทยุ ปลายทางแกะกลับจากชั้น 1 ขึ้นไปชั้น 7",
    headers: ["Ethernet: MAC address", "IP: IP address", "TCP: port"],
  },
];

function Wrapped({ headers }: { headers: string[] }) {
  if (headers.length === 0) {
    return (
      <p className="rounded-md bg-accent px-3 py-2 text-center font-semibold text-on-accent">
        ข้อมูล
      </p>
    );
  }
  const [outer, ...inner] = headers;
  return (
    <div className="rounded-lg border-2 border-accent p-2 sm:p-3">
      <p className="mb-2 text-sm font-semibold">{outer}</p>
      <Wrapped headers={inner} />
    </div>
  );
}

/** กดดูทีละชั้นของ OSI ว่าข้อมูลถูกห่อเพิ่มอย่างไร */
export function EncapsulationExplorer() {
  const [current, setCurrent] = useState(0);
  const stage = stages[current];

  return (
    <div className="grid overflow-hidden rounded-2xl border border-line bg-surface md:grid-cols-[15rem_minmax(0,1fr)]">
      <ol className="grid grid-cols-2 gap-2 bg-sky p-4 md:grid-cols-1">
        {stages.map(({ layer }, index) => (
          <li key={layer}>
            <button
              type="button"
              aria-pressed={index === current}
              onClick={() => setCurrent(index)}
              className="w-full rounded-lg px-3 py-2 text-left font-semibold transition-colors hover:bg-surface aria-pressed:bg-accent aria-pressed:text-on-accent"
            >
              {layer}
            </button>
          </li>
        ))}
      </ol>
      <div aria-live="polite" className="p-5 sm:p-6">
        <h3 className="text-xl font-bold">{stage.duty}</h3>
        <p className="mt-2 md:min-h-14">
          <RichText text={stage.detail} />
        </p>
        <p className="mt-4 mb-2 text-sm text-muted">
          หน่วยข้อมูลในชั้นนี้ <strong className="text-ink">{stage.unit}</strong>
        </p>
        <Wrapped headers={stage.headers} />
      </div>
    </div>
  );
}
