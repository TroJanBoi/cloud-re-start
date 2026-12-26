"use client";

import { useLayoutEffect } from "react";

type Theme = "light" | "dark";

function readTheme(): Theme {
  let stored: string | null = null;
  try {
    stored = localStorage.getItem("theme");
  } catch {
    // localStorage ถูกปิดอยู่ ใช้ค่าของระบบแทน
  }
  if (stored === "light" || stored === "dark") return stored;
  return matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function applyTheme(theme: Theme) {
  document.documentElement.setAttribute("data-theme", theme);
}

export function ThemeToggle() {
  // Strict Mode ใน dev ล้าง attribute ที่ inline script ตั้งไว้ จึงต้องตั้งซ้ำ
  useLayoutEffect(() => applyTheme(readTheme()), []);

  function toggle() {
    const isDark = document.documentElement.dataset.theme === "dark";
    const next: Theme = isDark ? "light" : "dark";
    applyTheme(next);
    try {
      localStorage.setItem("theme", next);
    } catch {
      // จำค่าไม่ได้ แต่ยังสลับในหน้านี้ได้
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      className="flex items-center gap-2.5 rounded-full py-1.5 text-sm font-medium"
    >
      <span className="sr-only">เปลี่ยนเป็น</span>
      <span className="dark:hidden">กลางคืน</span>
      <span className="hidden dark:inline">กลางวัน</span>
      <span
        aria-hidden
        className="flex h-8 w-14 items-center rounded-full border border-line bg-sky p-1"
      >
        <span className="grid size-6 place-items-center rounded-full bg-accent text-on-accent transition-transform duration-300 dark:translate-x-[1.375rem]">
          <svg viewBox="0 0 24 24" className="size-4 dark:hidden" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.900 4.900l1.400 1.400M17.700 17.700l1.400 1.400M4.900 19.100l1.400-1.400M17.700 6.300l1.400-1.400" />
          </svg>
          <svg viewBox="0 0 24 24" className="hidden size-4 dark:block" fill="currentColor">
            <path d="M20 14.500A8.500 8.500 0 0 1 9.500 4a8.500 8.500 0 1 0 10.500 10.500Z" />
          </svg>
        </span>
      </span>
    </button>
  );
}
