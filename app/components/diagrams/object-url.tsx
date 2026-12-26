import { Fragment } from "react";

const parts = [
  { text: "https://", label: "" },
  { text: "my-photos", label: "ชื่อ bucket" },
  { text: ".s3.", label: "" },
  { text: "ap-southeast-7", label: "รหัส Region" },
  { text: ".amazonaws.com/", label: "" },
  { text: "trip/beach.jpg", label: "object key" },
];

export function ObjectUrl() {
  return (
    <figure className="rounded-2xl bg-sky p-5 sm:p-6">
      <p className="text-lg leading-loose font-semibold sm:text-xl">
        {parts.map(({ text, label }) => (
          <Fragment key={text}>
            <span
              className={`whitespace-nowrap ${label ? "rounded-md bg-accent px-1.5 py-1 text-on-accent" : ""}`}
            >
              {text}
            </span>
            <wbr />
          </Fragment>
        ))}
      </p>
      <dl className="mt-4 grid gap-3 sm:grid-cols-3">
        {parts
          .filter(({ label }) => label)
          .map(({ text, label }) => (
            <div key={text} className="rounded-lg bg-surface p-3">
              <dt className="text-sm text-muted">{label}</dt>
              <dd className="font-semibold">{text}</dd>
            </div>
          ))}
      </dl>
      <figcaption className="mt-4 text-sm text-muted">
        ชื่อ bucket และไฟล์ในภาพเป็นตัวอย่างสมมติ
      </figcaption>
    </figure>
  );
}
