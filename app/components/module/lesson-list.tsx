import Link from "next/link";
import { lessonHref } from "@/content";
import type { CourseModule } from "@/content/types";

export function LessonList({ module }: { module: CourseModule }) {
  return (
    <ol className="max-w-3xl divide-y divide-line">
      {module.lessons.map((lesson, index) => (
        <li key={lesson.slug}>
          <Link
            href={lessonHref(module.slug, lesson.slug)}
            prefetch={true}
            className="group flex gap-5 py-7"
          >
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-accent font-bold text-on-accent">
              {index + 1}
            </span>
            <div>
              <h2 className="text-2xl font-bold underline-offset-4 group-hover:underline">
                {lesson.title}
              </h2>
              <p className="mt-1.5 text-muted">{lesson.summary}</p>
            </div>
          </Link>
        </li>
      ))}
    </ol>
  );
}
