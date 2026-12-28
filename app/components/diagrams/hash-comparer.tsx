"use client";

import { useEffect, useState } from "react";

const ORIGINAL = "โอนเงิน 100 บาท";

async function sha256(text: string) {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
}

/** แก้ข้อความที่ปลายทางได้รับ แล้วเทียบ SHA-256 กับต้นทาง คำนวณจริงใน browser */
export function HashComparer() {
  const [received, setReceived] = useState(ORIGINAL);
  const [hashes, setHashes] = useState({ sent: "", received: "" });

  useEffect(() => {
    let isCurrent = true;
    Promise.all([sha256(ORIGINAL), sha256(received)]).then(([sent, receivedHash]) => {
      if (isCurrent) setHashes({ sent, received: receivedHash });
    });
    return () => {
      isCurrent = false;
    };
  }, [received]);

  const isReady = hashes.sent !== "";
  const isSame = hashes.sent === hashes.received;

  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface">
      <div className="grid gap-6 bg-sky p-5 sm:p-6 md:grid-cols-2">
        <div>
          <p className="text-sm text-muted">ต้นทางส่ง</p>
          <p className="mt-1 rounded-lg border border-transparent py-2 font-semibold">{ORIGINAL}</p>
        </div>
        <div>
          <label htmlFor="hash-received" className="text-sm text-muted">
            ปลายทางได้รับ ลองแก้ดู
          </label>
          <input
            id="hash-received"
            value={received}
            onChange={(event) => setReceived(event.target.value)}
            className="mt-1 w-full rounded-lg border border-line bg-surface px-3 py-2 font-semibold"
          />
        </div>
      </div>
      <div className="p-5 sm:p-6">
        <dl className="grid gap-6 md:grid-cols-2">
          <div>
            <dt className="text-sm text-muted">SHA-256 ของต้นทาง</dt>
            <dd className="mt-1 min-h-12 font-mono text-sm break-all">{hashes.sent}</dd>
          </div>
          <div>
            <dt className="text-sm text-muted">SHA-256 ของที่ได้รับ</dt>
            <dd className="mt-1 min-h-12 font-mono text-sm break-all">{hashes.received}</dd>
          </div>
        </dl>
        <p aria-live="polite" className="mt-5 min-h-7 text-lg font-bold">
          {isReady && (isSame ? "ตรงกัน ข้อมูลไม่ถูกแก้" : "ไม่ตรงกัน ข้อมูลเปลี่ยนไปแล้ว")}
        </p>
      </div>
    </div>
  );
}
