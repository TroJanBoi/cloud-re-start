import { RichText } from "./rich-text";

export function Takeaways({ items }: { items: string[] }) {
  return (
    <section id="takeaways" className="scroll-mt-8 rounded-2xl bg-sky p-6 sm:p-8">
      <h2 className="text-2xl font-bold sm:text-3xl">สรุปสั้น ๆ</h2>
      <ul className="mt-5 list-disc space-y-3 pl-5 text-lg marker:text-accent">
        {items.map((item) => (
          <li key={item}><RichText text={item} /></li>
        ))}
      </ul>
    </section>
  );
}
