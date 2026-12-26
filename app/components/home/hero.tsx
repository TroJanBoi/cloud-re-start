import Link from "next/link";
import { lessonHref, publishedModules } from "@/content";
import { SkyScene } from "./sky-scene";

export function Hero() {
  const [firstModule] = publishedModules;
  const [firstLesson] = firstModule.lessons;

  return (
    <section className="overflow-hidden bg-sky">
      <div className="mx-auto grid max-w-6xl items-end gap-6 px-5 pt-14 sm:px-8 lg:grid-cols-[1.1fr_1fr] lg:pt-20">
        <div className="lg:pb-24">
          <h1 className="text-4xl leading-[1.25] font-bold sm:text-5xl sm:leading-[1.25] lg:text-6xl lg:leading-[1.25]">
            สรุปบทเรียน AWS re/Start
          </h1>
          <p className="mt-5 max-w-lg text-lg">
            อ่านทบทวนเป็นภาษาไทย มีไดอะแกรมให้กดดูทีละส่วน
            และคำถามท้ายบทไว้เช็กความเข้าใจ
          </p>
          <Link
            href={lessonHref(firstModule.slug, firstLesson.slug)}
            prefetch={true}
            className="mt-8 inline-block rounded-full bg-accent px-7 py-3.5 font-semibold text-on-accent transition-opacity hover:opacity-90"
          >
            เริ่มที่บทแรก
          </Link>
        </div>
        <SkyScene />
      </div>
    </section>
  );
}
