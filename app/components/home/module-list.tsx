import Link from "next/link";
import { moduleHref, modules } from "@/content";
import type { CourseModule } from "@/content/types";

export function ModuleList() {
  return (
    <section
      id="modules"
      className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20"
    >
      <h2 className="text-3xl font-bold">Module ทั้งหมด</h2>
      <ol className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
        {modules.map((module, index) => (
          <li key={module.slug}>
            <ModuleCard module={module} position={index + 1} />
          </li>
        ))}
      </ol>
    </section>
  );
}

type ModuleCardProps = { module: CourseModule; position: number };

const cardClass =
  "flex h-full min-h-32 flex-col justify-between gap-5 rounded-2xl p-4 sm:min-h-36 sm:p-6";

function ModuleCard({ module, position }: ModuleCardProps) {
  if (module.lessons.length === 0) {
    return (
      <div className={`${cardClass} bg-surface text-muted`}>
        <span className="tabular-nums">{position}</span>
        <h3 className="leading-snug font-medium sm:text-lg">
          {module.title}
          <span className="sr-only"> (ยังไม่มีสรุป)</span>
        </h3>
      </div>
    );
  }

  return (
    <Link
      href={moduleHref(module.slug)}
      prefetch={true}
      className={`${cardClass} bg-accent text-on-accent transition-transform hover:-translate-y-1`}
    >
      <span className="flex justify-between font-medium tabular-nums">
        <span>{position}</span>
        <span>{module.lessons.length} บท</span>
      </span>
      <h3 className="text-lg leading-snug font-bold sm:text-xl">
        {module.title}
      </h3>
    </Link>
  );
}
