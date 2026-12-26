import { RichText } from "./rich-text";

type DataTableProps = { caption: string; head: string[]; rows: string[][] };

export function DataTable({ caption, head, rows }: DataTableProps) {
  return (
    <div
      role="region"
      aria-label={caption}
      tabIndex={0}
      className="overflow-x-auto rounded-xl border border-line bg-surface"
    >
      <table className="w-full min-w-md text-left">
        <caption className="sr-only">{caption}</caption>
        <thead className="bg-accent-soft">
          <tr>
            {head.map((label, index) =>
              label ? (
                <th key={index} scope="col" className="px-4 py-3 font-semibold">
                  {label}
                </th>
              ) : (
                <td key={index} />
              ),
            )}
          </tr>
        </thead>
        <tbody>
          {rows.map(([label, ...cells]) => (
            <tr key={label} className="border-t border-line align-top">
              <th scope="row" className="px-4 py-3 font-semibold">
                <RichText text={label} />
              </th>
              {cells.map((cell, index) => (
                <td key={index} className="px-4 py-3">
                  <RichText text={cell} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
