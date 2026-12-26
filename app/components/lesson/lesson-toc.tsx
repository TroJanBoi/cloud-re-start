"use client";

import { useEffect, useState } from "react";

type TocItem = { id: string; title: string };

export function LessonToc({ items }: { items: TocItem[] }) {
  const [activeId, setActiveId] = useState(items[0]?.id);

  useEffect(() => {
    // หัวข้อที่กำลังอ่านคือหัวข้อที่พาดผ่านแถบช่วงบนของจอ
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        }
      },
      { rootMargin: "-20% 0px -75% 0px" },
    );
    for (const { id } of items) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, [items]);

  const links = (
    <ul className="space-y-1">
      {items.map(({ id, title }) => (
        <li key={id}>
          <a
            href={`#${id}`}
            aria-current={activeId === id ? "location" : undefined}
            className="block rounded-lg px-3 py-1.5 text-muted transition-colors hover:text-ink aria-[current]:bg-accent-soft aria-[current]:font-semibold aria-[current]:text-ink"
          >
            {title}
          </a>
        </li>
      ))}
    </ul>
  );

  return (
    <>
      <details className="mb-10 rounded-xl border border-line bg-surface p-4 lg:hidden">
        <summary className="cursor-pointer font-semibold">หัวข้อในบทนี้</summary>
        <nav aria-label="หัวข้อในบทนี้" className="mt-3">
          {links}
        </nav>
      </details>
      <nav
        aria-label="หัวข้อในบทนี้"
        className="sticky top-24 hidden max-h-[calc(100dvh-7rem)] self-start overflow-y-auto lg:block"
      >
        {links}
      </nav>
    </>
  );
}
