"use client";

import { useState } from "react";
import { RichText } from "@/components/lesson/rich-text";

type Statement = { name: string; effect: "Allow" | "Deny" };

type PolicyEvaluatorProps = { request: string; statements: Statement[] };

/** เลือก policy ที่แนบอยู่ แล้วดูว่า IAM ตัดสินคำขอเดียวกันอย่างไร */
export function PolicyEvaluator({ request, statements }: PolicyEvaluatorProps) {
  const [attached, setAttached] = useState<string[]>([]);
  const effects = statements.filter(({ name }) => attached.includes(name)).map(({ effect }) => effect);
  const denied = effects.includes("Deny");
  const allowed = !denied && effects.includes("Allow");

  const checks = [
    { question: "มี Deny ที่ตรงกับคำขอไหม", answer: denied ? "มี ปฏิเสธทันที" : "ไม่มี ตรวจต่อ" },
    {
      question: "มี Allow ที่ตรงกับคำขอไหม",
      answer: denied ? "ไม่มีผลแล้ว" : allowed ? "มี อนุญาต" : "ไม่มี ปฏิเสธตามค่าเริ่มต้น",
    },
  ];

  return (
    <div className="grid overflow-hidden rounded-2xl border border-line bg-surface md:grid-cols-2">
      <div className="bg-sky p-5 sm:p-6">
        <p className="text-sm text-muted">คำขอ</p>
        <p className="font-semibold">
          <RichText text={request} />
        </p>
        <p className="mt-5 text-sm text-muted">Policy ที่แนบอยู่</p>
        <ul className="mt-2 space-y-2">
          {statements.map(({ name, effect }) => (
            <li key={name}>
              <label className="flex cursor-pointer gap-3 rounded-lg border border-line bg-surface px-3 py-2 hover:border-accent">
                <input
                  type="checkbox"
                  checked={attached.includes(name)}
                  onChange={() =>
                    setAttached(
                      attached.includes(name)
                        ? attached.filter((item) => item !== name)
                        : [...attached, name],
                    )
                  }
                  className="mt-1.5 size-4 shrink-0 accent-accent"
                />
                <span>
                  <strong>{effect}</strong> <RichText text={name} />
                </span>
              </label>
            </li>
          ))}
        </ul>
      </div>
      <div aria-live="polite" className="p-5 sm:p-6">
        <p className="text-sm text-muted">ผลการตัดสิน</p>
        <p className="text-2xl font-bold">{allowed ? "อนุญาต" : "ปฏิเสธ"}</p>
        <p className="text-muted">
          {denied ? "Explicit deny" : allowed ? "Explicit allow" : "Implicit deny"}
        </p>
        <ol className="mt-5 space-y-3">
          {checks.map(({ question, answer }, index) => (
            <li key={question} className="border-t border-line pt-3">
              <p className="font-semibold">
                {index + 1}. {question}
              </p>
              <p className="text-muted">{answer}</p>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
