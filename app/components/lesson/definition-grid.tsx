import { RichText } from "./rich-text";

type DefinitionGridProps = { items: { term: string; description: string }[] };

export function DefinitionGrid({ items }: DefinitionGridProps) {
  return (
    <dl className="grid gap-x-8 gap-y-5 sm:grid-cols-[repeat(auto-fit,minmax(12rem,1fr))]">
      {items.map(({ term, description }) => (
        <div key={term} className="border-t-2 border-accent pt-3">
          <dt className="text-lg font-semibold"><RichText text={term} /></dt>
          <dd className="mt-1 text-muted"><RichText text={description} /></dd>
        </div>
      ))}
    </dl>
  );
}
