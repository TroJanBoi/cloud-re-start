import Link from "next/link";
import { lessonHref } from "@/content";
import type { Lesson } from "@/content/types";

type LessonPagerProps = {
  moduleSlug: string;
  previous?: Lesson;
  next?: Lesson;
};

export function LessonPager({ moduleSlug, previous, next }: LessonPagerProps) {
  const links = [
    { label: "บทก่อนหน้า", lesson: previous, className: "" },
    { label: "บทถัดไป", lesson: next, className: "sm:col-start-2 sm:text-right" },
  ];

  return (
    <nav aria-label="บทเรียนอื่น" className="grid gap-4 sm:grid-cols-2">
      {links.map(
        ({ label, lesson, className }) =>
          lesson && (
            <Link
              key={lesson.slug}
              href={lessonHref(moduleSlug, lesson.slug)}
              prefetch={true}
              className={`rounded-2xl border border-line bg-surface p-5 transition-colors hover:border-accent ${className}`}
            >
              <span className="text-sm text-muted">{label}</span>
              <span className="block text-lg font-semibold">{lesson.title}</span>
            </Link>
          ),
      )}
    </nav>
  );
}
