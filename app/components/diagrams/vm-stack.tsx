const machines = [
  { name: "VM 1", os: "Linux" },
  { name: "VM 2", os: "Windows" },
];

export function VmStack() {
  return (
    <figure className="rounded-2xl bg-sky p-5">
      <div className="mx-auto max-w-xl space-y-2 text-center">
        <div className="grid grid-cols-2 gap-2">
          {machines.map(({ name, os }) => (
            <div key={name} className="rounded-lg border-2 border-accent bg-surface p-3">
              <p className="font-bold">{name}</p>
              <p className="mt-2 rounded-md bg-accent-soft py-1.5 text-sm">Application</p>
              <p className="mt-1.5 rounded-md bg-accent-soft py-1.5 text-sm">OS: {os}</p>
            </div>
          ))}
        </div>
        <p className="rounded-lg bg-accent p-3 font-bold text-on-accent">Hypervisor</p>
        <div className="rounded-lg border-2 border-line bg-surface p-3">
          <p className="font-bold">Host (เครื่องจริง)</p>
          <p className="text-sm text-muted">CPU, memory, disk, network</p>
        </div>
      </div>
      <figcaption className="mt-4 text-center text-sm text-muted">
        VM เข้าถึงทรัพยากรของเครื่องจริงผ่าน hypervisor เท่านั้น
      </figcaption>
    </figure>
  );
}
