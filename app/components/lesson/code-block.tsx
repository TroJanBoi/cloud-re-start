export function CodeBlock({ label, code }: { label: string; code: string }) {
  return (
    <pre
      role="region"
      aria-label={label}
      tabIndex={0}
      className="overflow-x-auto rounded-xl border border-line bg-surface p-5 font-mono text-sm leading-relaxed"
    >
      <code>{code}</code>
    </pre>
  );
}
