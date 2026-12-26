import { RichText } from "./rich-text";

type Step = { title: string; detail: string };

/** ขั้นตอนที่ต้องทำตามลำดับ */
export function StepList({ steps }: { steps: Step[] }) {
  return (
    <ol className="space-y-5">
      {steps.map(({ title, detail }, index) => (
        <li key={title} className="flex gap-4">
          <span
            aria-hidden
            className="flex size-9 shrink-0 items-center justify-center rounded-full bg-accent font-bold text-on-accent"
          >
            {index + 1}
          </span>
          <div className="min-w-0 pt-1">
            <h3 className="text-lg font-semibold"><RichText text={title} /></h3>
            <p className="mt-1 text-muted"><RichText text={detail} /></p>
          </div>
        </li>
      ))}
    </ol>
  );
}
