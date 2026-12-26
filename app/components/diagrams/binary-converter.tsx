"use client";

import { useState } from "react";

const weights = [128, 64, 32, 16, 8, 4, 2, 1];
const presets = [219, 103, 21, 59, 255, 0];

/** เปิดปิดทีละบิต แล้วดูผลรวมเป็นเลขฐานสิบ */
export function BinaryConverter() {
  const [value, setValue] = useState(219);
  const used = weights.filter((weight) => value & weight);

  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface">
      <div className="grid grid-cols-4 gap-2 bg-sky p-4 sm:grid-cols-8">
        {weights.map((weight) => {
          const isOn = (value & weight) > 0;
          return (
            <button
              key={weight}
              type="button"
              aria-pressed={isOn}
              aria-label={`บิตค่า ${weight}`}
              onClick={() => setValue(value ^ weight)}
              className="rounded-lg border-2 border-line bg-surface py-2 text-center transition-colors hover:border-accent aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:text-on-accent"
            >
              <span className="block text-sm">{weight}</span>
              <span className="block font-mono text-2xl font-bold">{isOn ? 1 : 0}</span>
            </button>
          );
        })}
      </div>
      <div className="p-5 sm:p-6">
        <div aria-live="polite">
          <p className="font-mono text-xl font-bold sm:text-2xl">
            {value.toString(2).padStart(8, "0")} = {value}
          </p>
          <p className="mt-1 text-muted">
            {used.length > 0 ? used.join(" + ") : "ทุกบิตปิด"}
            {used.length > 1 && ` = ${value}`}
          </p>
        </div>
        <p className="mt-5 text-sm text-muted">ลองเลขเหล่านี้</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {presets.map((preset) => (
            <button
              key={preset}
              type="button"
              aria-pressed={preset === value}
              onClick={() => setValue(preset)}
              className="rounded-full border border-line px-4 py-1.5 font-semibold transition-colors hover:border-accent aria-pressed:border-accent aria-pressed:bg-accent-soft"
            >
              {preset}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
