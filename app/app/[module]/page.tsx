import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumb } from "@/components/layout/breadcrumb";
import { LessonList } from "@/components/module/lesson-list";
import { findModule, publishedModules } from "@/content";

type Props = PageProps<"/[module]">;

// เหตุผลเดียวกับหน้าบทเรียน: prerender ทั้งหน้า และลิงก์ภายใน prefetch ไว้แล้ว
export const ensureStatic = "navigation";
export const instant = false;

export function generateStaticParams() {
  return publishedModules.map(({ slug }) => ({ module: slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const courseModule = findModule((await params).module);
  if (!courseModule) return {};
  return { title: courseModule.title, description: courseModule.description };
}

export default async function ModulePage({ params }: Props) {
  const courseModule = findModule((await params).module);
  if (!courseModule) notFound();

  return (
    <>
      <header className="border-b border-line bg-sky">
        <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
          <Breadcrumb />
          <h1 className="mt-2 text-4xl leading-tight font-bold sm:text-5xl">
            {courseModule.title}
          </h1>
          <p className="mt-4 max-w-2xl text-lg">{courseModule.description}</p>
        </div>
      </header>
      <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 lg:py-14">
        <LessonList module={courseModule} />
      </div>
    </>
  );
}
