import type { SelfCheckQuestion } from "@/content/types";
import { RichText } from "./rich-text";

export function SelfCheck({ questions }: { questions: SelfCheckQuestion[] }) {
  return (
    <section id="self-check" className="scroll-mt-8">
      <h2 className="text-2xl font-bold sm:text-3xl">ทบทวนตัวเอง</h2>
      <p className="mt-3 text-muted">
        ลองตอบในใจก่อน แล้วกดที่คำถามเพื่อดูเฉลย คำถามแต่งขึ้นใหม่
        ไม่ใช่ข้อสอบ KC ของคอร์ส
      </p>
      <div className="mt-5 divide-y divide-line border-y border-line">
        {questions.map(({ question, answer }) => (
          <details key={question} className="group">
            <summary className="flex cursor-pointer list-none items-start justify-between gap-4 py-4 font-semibold hover:text-accent [&::-webkit-details-marker]:hidden">
              <span><RichText text={question} /></span>
              <svg viewBox="0 0 20 20" className="mt-1.5 size-4 shrink-0 transition-transform group-open:rotate-180" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="m4 7 6 6 6-6" />
              </svg>
            </summary>
            <p className="pr-8 pb-5"><RichText text={answer} /></p>
          </details>
        ))}
      </div>
    </section>
  );
}
