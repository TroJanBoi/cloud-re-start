"use client";

import { useState } from "react";
import { RichText } from "@/components/lesson/rich-text";

type Message = { from: "left" | "right"; label: string; detail: string };

type Scenario = { name: string; messages: Message[] };

type SequenceExplorerProps = { left: string; right: string; scenarios: Scenario[] };

/** ข้อความที่สองฝั่งส่งหากัน เลื่อนดูทีละข้อความ */
export function SequenceExplorer({ left, right, scenarios }: SequenceExplorerProps) {
  const [current, setCurrent] = useState(0);
  const [step, setStep] = useState(0);
  const { messages } = scenarios[current];

  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface">
      <ul className="flex flex-wrap gap-2 bg-sky p-4">
        {scenarios.map(({ name }, index) => (
          <li key={name}>
            <button
              type="button"
              aria-pressed={index === current}
              onClick={() => {
                setCurrent(index);
                setStep(0);
              }}
              className="rounded-lg px-4 py-2 font-semibold transition-colors hover:bg-surface aria-pressed:bg-accent aria-pressed:text-on-accent"
            >
              {name}
            </button>
          </li>
        ))}
      </ul>
      <div className="p-5 sm:p-6">
        <div className="flex justify-between font-bold">
          <p>{left}</p>
          <p>{right}</p>
        </div>
        <ol className="mt-2 border-x-4 border-line py-2 sm:min-h-52">
          {messages.map(({ from, label }, index) => (
            <li
              key={index}
              aria-current={index === step ? "step" : undefined}
              className={`px-1 py-2 transition-opacity ${index > step ? "invisible" : index === step ? "text-accent" : "text-muted"}`}
            >
              <p className="text-center font-mono font-semibold">{label}</p>
              <span className="sr-only">
                จาก {from === "left" ? left : right} ไป {from === "left" ? right : left}
              </span>
              <span aria-hidden className={`flex items-center ${from === "right" ? "rotate-180" : ""}`}>
                <span className="h-0.5 flex-1 bg-current" />
                <svg viewBox="0 0 12 12" className="-ml-1.5 size-4" fill="currentColor">
                  <path d="M2 0l10 6-10 6z" />
                </svg>
              </span>
            </li>
          ))}
        </ol>
        <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <p aria-live="polite" className="sm:min-h-14">
            <RichText text={messages[step].detail} />
          </p>
          <button
            type="button"
            onClick={() => setStep((step + 1) % messages.length)}
            className="shrink-0 self-start rounded-full bg-accent px-4 py-2 font-semibold text-on-accent hover:opacity-90"
          >
            {step === messages.length - 1 ? "เริ่มใหม่" : "ข้อความถัดไป"}
          </button>
        </div>
      </div>
    </div>
  );
}
