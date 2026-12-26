import { Fragment } from "react";
import { RichText } from "@/components/lesson/rich-text";

type LinePart = {
  text: string;
  /** ไม่ใส่ถ้าเป็นแค่ตัวคั่น */
  label?: string;
  detail?: string;
};

/** แยกข้อความหนึ่งบรรทัดออกเป็นส่วน ๆ พร้อมคำอธิบายแต่ละส่วน */
export function LineAnatomy({ parts, caption }: { parts: LinePart[]; caption: string }) {
  return (
    <figure className="rounded-2xl bg-sky p-5 sm:p-6">
      <p className="text-lg leading-loose font-semibold sm:text-xl">
        {parts.map(({ text, label }, index) => (
          <Fragment key={index}>
            <span
              className={`whitespace-pre ${label ? "mx-0.5 rounded-md bg-accent px-1.5 py-1 text-on-accent" : ""}`}
            >
              {text}
            </span>
            <wbr />
          </Fragment>
        ))}
      </p>
      <dl className="mt-4 grid gap-3 sm:grid-cols-[repeat(auto-fit,minmax(11rem,1fr))]">
        {parts.map(
          ({ text, label, detail }, index) =>
            label && (
              <div key={index} className="rounded-lg bg-surface p-3">
                <dt className="text-sm text-muted">{label}</dt>
                <dd>
                  <span className="font-semibold">{text}</span>
                  {detail && (
                    <span className="mt-1 block text-sm">
                      <RichText text={detail} />
                    </span>
                  )}
                </dd>
              </div>
            ),
        )}
      </dl>
      <figcaption className="mt-4 text-sm text-muted">{caption}</figcaption>
    </figure>
  );
}
