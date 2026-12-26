import Link from "next/link";
import { moduleHref } from "@/content";
import type { CourseModule } from "@/content/types";

type BreadcrumbProps = {
  /** ใส่เมื่ออยู่ในหน้าบทเรียน เพื่อให้กดกลับไปหน้า module ได้ */
  module?: CourseModule;
};

export function Breadcrumb({ module }: BreadcrumbProps) {
  const linkClass = "underline-offset-4 hover:text-ink hover:underline";

  return (
    <nav aria-label="ตำแหน่งของหน้านี้" className="font-medium text-muted">
      <ol className="flex flex-wrap gap-x-2">
        <li>
          <Link href="/#modules" className={linkClass}>
            Module ทั้งหมด
          </Link>
        </li>
        {module && (
          <li className="before:mr-2 before:content-['/']">
            <Link
              href={moduleHref(module.slug)}
              prefetch={true}
              className={linkClass}
            >
              {module.title}
            </Link>
          </li>
        )}
      </ol>
    </nav>
  );
}
