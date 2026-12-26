import { Fragment } from "react";
import { RichText } from "@/components/lesson/rich-text";

type FlowNode = { name: string; detail: string };

/** กล่องต่อกันด้วยลูกศร จอเล็กเรียงลงล่าง */
export function FlowFigure({ nodes, caption }: { nodes: FlowNode[]; caption: string }) {
  return (
    <figure className="rounded-2xl bg-sky p-5">
      <div className="flex flex-col md:flex-row md:items-stretch">
        {nodes.map(({ name, detail }, index) => (
          <Fragment key={index}>
            {index > 0 && (
              <svg
                viewBox="0 0 24 24"
                aria-hidden
                className="mx-auto my-1 size-7 shrink-0 rotate-90 text-accent md:mx-1 md:my-auto md:rotate-0"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M3 12h17M14 6l6 6-6 6" />
              </svg>
            )}
            <div className="min-w-0 flex-1 rounded-lg border-2 border-accent bg-surface p-3 text-center">
              <p className="leading-snug font-semibold"><RichText text={name} /></p>
              <p className="mt-1 text-sm text-muted"><RichText text={detail} /></p>
            </div>
          </Fragment>
        ))}
      </div>
      <figcaption className="mt-4 text-center text-sm text-muted">{caption}</figcaption>
    </figure>
  );
}
