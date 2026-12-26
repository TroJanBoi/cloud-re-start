import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumb } from "@/components/layout/breadcrumb";
import { LessonPager } from "@/components/lesson/lesson-pager";
import { LessonToc } from "@/components/lesson/lesson-toc";
import { SelfCheck } from "@/components/lesson/self-check";
import { Takeaways } from "@/components/lesson/takeaways";
import { findLesson, publishedModules } from "@/content";

type Props = PageProps<"/[module]/[lesson]">;

// ทุกบทถูก prerender ไว้ทั้งหน้า และลิงก์ภายในใช้ prefetch={true}
// จึงไม่ต้องมี shell กลางระหว่างรอ และ slug ที่ไม่มีจริงยังตอบ 404 ได้
export const ensureStatic = "navigation";
export const instant = false;

export function generateStaticParams() {
  return publishedModules.flatMap((module) =>
    module.lessons.map((lesson) => ({
      module: module.slug,
      lesson: lesson.slug,
    })),
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { module, lesson } = await params;
  const found = findLesson(module, lesson);
  if (!found) return {};
  return { title: found.lesson.title, description: found.lesson.summary };
}

export default async function LessonPage({ params }: Props) {
  const { module: moduleSlug, lesson: lessonSlug } = await params;
  const found = findLesson(moduleSlug, lessonSlug);
  if (!found) notFound();

  const { module, lesson, previous, next } = found;
  const toc = [
    ...lesson.sections.map(({ id, title }) => ({ id, title })),
    { id: "takeaways", title: "สรุปสั้น ๆ" },
    { id: "self-check", title: "ทบทวนตัวเอง" },
  ];

  return (
    <article>
      <header className="border-b border-line bg-sky">
        <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
          <Breadcrumb module={module} />
          <h1 className="mt-2 text-4xl leading-tight font-bold sm:text-5xl">
            {lesson.title}
          </h1>
          <p className="mt-4 max-w-2xl text-lg">{lesson.summary}</p>
          <a
            href={lesson.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-block font-medium text-accent underline underline-offset-4"
          >
            เปิดบทเรียนต้นฉบับใน Canvas (ต้องล็อกอิน)
          </a>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 lg:grid lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-14 lg:py-14">
        <LessonToc items={toc} />
        <div className="min-w-0 space-y-16">
          {lesson.sections.map((section) => (
            <section key={section.id} id={section.id} className="scroll-mt-8">
              <h2 className="text-2xl font-bold sm:text-3xl">{section.title}</h2>
              <div className="mt-5 space-y-6">{section.body}</div>
            </section>
          ))}
          <Takeaways items={lesson.takeaways} />
          <SelfCheck questions={lesson.selfCheck} />
          <LessonPager
            moduleSlug={module.slug}
            previous={previous}
            next={next}
          />
        </div>
      </div>
    </article>
  );
}
