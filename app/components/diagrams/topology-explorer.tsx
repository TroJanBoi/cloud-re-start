"use client";

import { useState } from "react";

type Node = { id: string; x: number; y: number; hub?: boolean };
type Link = [string, string];

type Topology = {
  name: string;
  detail: string;
  /** จุดที่จะพังเมื่อกดปุ่ม เป็นชื่อ node หรือสายหนึ่งเส้น */
  failure: { label: string; node?: string; link?: Link; result: string };
  nodes: Node[];
  links: Link[];
};

const ring = (count: number, cx: number, cy: number, radius: number, prefix = ""): Node[] =>
  Array.from({ length: count }, (_, index) => {
    const angle = (index / count) * 2 * Math.PI - Math.PI / 2;
    return {
      id: `${prefix}${index + 1}`,
      x: Math.round(cx + radius * Math.cos(angle)),
      y: Math.round(cy + radius * Math.sin(angle)),
    };
  });

const meshNodes = ring(5, 160, 100, 78);

const topologies: Topology[] = [
  {
    name: "Bus",
    detail: "ทุกเครื่องเกาะสายเส้นเดียว ใช้สายน้อยและติดตั้งง่าย แต่ส่งได้ทีละเครื่อง ถ้าส่งพร้อมกันสัญญาณจะชนกัน",
    failure: {
      label: "ตัดสายหลัก",
      link: ["b2", "b3"],
      result: "สายหลักขาดจุดเดียว เครือข่ายใช้ไม่ได้ทั้งเส้น เพราะสัญญาณสะท้อนที่ปลายที่ขาด",
    },
    nodes: [
      { id: "1", x: 50, y: 50 },
      { id: "2", x: 125, y: 150 },
      { id: "3", x: 195, y: 50 },
      { id: "4", x: 270, y: 150 },
      { id: "b1", x: 50, y: 100, hub: true },
      { id: "b2", x: 125, y: 100, hub: true },
      { id: "b3", x: 195, y: 100, hub: true },
      { id: "b4", x: 270, y: 100, hub: true },
    ],
    links: [
      ["1", "b1"], ["2", "b2"], ["3", "b3"], ["4", "b4"],
      ["b1", "b2"], ["b2", "b3"], ["b3", "b4"],
    ],
  },
  {
    name: "Star",
    detail: "ทุกเครื่องต่อเข้า switch ตรงกลาง เพิ่มหรือถอดเครื่องได้ง่าย เป็นแบบที่พบในบ้านและสำนักงานทั่วไป",
    failure: {
      label: "Switch เสีย",
      node: "S",
      result: "Switch เป็นจุดเดียวที่พังแล้วล่มทั้งหมด แต่ถ้าสายของเครื่องใดขาด จะกระทบแค่เครื่องนั้น",
    },
    nodes: [...ring(5, 160, 100, 78), { id: "S", x: 160, y: 100, hub: true }],
    links: ring(5, 0, 0, 1).map(({ id }) => [id, "S"] as Link),
  },
  {
    name: "Full mesh",
    detail: "ทุกเครื่องต่อถึงกันโดยตรง ทนทานที่สุดแต่แพง เพราะสายเพิ่มเร็วมาก 5 เครื่องใช้ 10 เส้น",
    failure: {
      label: "ตัดสายหนึ่งเส้น",
      link: ["1", "3"],
      result: "ยังคุยกันได้ครบทุกเครื่อง ข้อมูลอ้อมไปทางเครื่องอื่นแทน",
    },
    nodes: meshNodes,
    links: meshNodes.flatMap((a, index) =>
      meshNodes.slice(index + 1).map((b) => [a.id, b.id] as Link),
    ),
  },
  {
    name: "Hybrid",
    detail: "ผสมหลายแบบ ที่พบบ่อยคือ star-bus แต่ละแผนกเป็น star แล้วเอา switch มาต่อกัน",
    failure: {
      label: "Switch A เสีย",
      node: "A",
      result: "ล่มเฉพาะแผนก A แผนก B ยังทำงานในแผนกตัวเองได้",
    },
    nodes: [
      { id: "1", x: 40, y: 40 },
      { id: "2", x: 40, y: 160 },
      { id: "A", x: 105, y: 100, hub: true },
      { id: "B", x: 215, y: 100, hub: true },
      { id: "3", x: 280, y: 40 },
      { id: "4", x: 280, y: 160 },
    ],
    links: [["1", "A"], ["2", "A"], ["A", "B"], ["B", "3"], ["B", "4"]],
  },
];

const sameLink = (a: Link, b?: Link) => b !== undefined && a[0] === b[0] && a[1] === b[1];

/** เครื่องที่ยังคุยกับเครื่องอื่นได้อย่างน้อยหนึ่งเครื่อง */
function connectedNodes({ name, nodes, failure }: Topology, links: Link[]) {
  // Bus ที่สายหลักขาดใช้ไม่ได้ทั้งเส้น แม้ในภาพจะยังดูเหมือนต่อถึงกันอยู่
  if (name === "Bus" && links.every((link) => !sameLink(link, failure.link))) return new Set();
  const reachable = new Set<string>();
  for (const start of nodes.filter(({ hub }) => !hub)) {
    const seen = new Set([start.id]);
    const queue = [start.id];
    while (queue.length > 0) {
      const id = queue.pop();
      for (const [a, b] of links) {
        const next = a === id ? b : b === id ? a : undefined;
        if (next && !seen.has(next)) {
          seen.add(next);
          queue.push(next);
        }
      }
    }
    if (nodes.some(({ id, hub }) => !hub && id !== start.id && seen.has(id))) {
      reachable.add(start.id);
    }
  }
  return reachable;
}

/** เลือกรูปแบบการต่อ แล้วลองทำให้พังดูผลกระทบ */
export function TopologyExplorer() {
  const [current, setCurrent] = useState(0);
  const [isBroken, setIsBroken] = useState(false);
  const topology = topologies[current];
  const { nodes, links, failure } = topology;

  const isDead = (link: Link) =>
    isBroken && (sameLink(link, failure.link) || link.includes(failure.node ?? ""));
  const reachable = connectedNodes(topology, links.filter((link) => !isDead(link)));
  const position = (id: string) => nodes.find((node) => node.id === id)!;

  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface">
      <ul className="grid grid-cols-2 gap-2 bg-sky p-4 sm:grid-cols-4">
        {topologies.map(({ name }, index) => (
          <li key={name}>
            <button
              type="button"
              aria-pressed={index === current}
              onClick={() => {
                setCurrent(index);
                setIsBroken(false);
              }}
              className="w-full rounded-lg px-3 py-2 font-semibold transition-colors hover:bg-surface aria-pressed:bg-accent aria-pressed:text-on-accent"
            >
              {name}
            </button>
          </li>
        ))}
      </ul>
      <div className="grid items-center gap-5 p-5 sm:p-6 md:grid-cols-2">
        <svg
          viewBox="0 0 320 200"
          role="img"
          aria-label={`ผังการต่อแบบ ${topology.name}`}
          className="mx-auto w-full max-w-sm"
        >
          {links.map((link) => {
            const [a, b] = link.map(position);
            const dead = isDead(link);
            return (
              <line
                key={link.join("-")}
                x1={a.x}
                y1={a.y}
                x2={b.x}
                y2={b.y}
                strokeWidth="3"
                stroke="currentColor"
                strokeDasharray={dead ? "3 7" : undefined}
                className={dead ? "text-muted" : "text-accent"}
              />
            );
          })}
          {nodes
            .filter(({ id }) => topology.name !== "Bus" || !id.startsWith("b"))
            .map(({ id, x, y, hub }) => {
              const down = isBroken && (hub ? id === failure.node : !reachable.has(id));
              const tone = down
                ? "fill-surface stroke-muted"
                : hub
                  ? "fill-accent stroke-accent"
                  : "fill-surface stroke-accent";
              return (
                <g key={id}>
                  {hub ? (
                    <rect x={x - 19} y={y - 15} width="38" height="30" rx="6" strokeWidth="3" strokeDasharray={down ? "4 4" : undefined} className={tone} />
                  ) : (
                    <circle cx={x} cy={y} r="17" strokeWidth="3" strokeDasharray={down ? "4 4" : undefined} className={tone} />
                  )}
                  <text
                    x={x}
                    y={y + 5}
                    textAnchor="middle"
                    className={`text-sm font-bold ${down ? "fill-muted" : hub ? "fill-on-accent" : "fill-ink"}`}
                  >
                    {id}
                  </text>
                </g>
              );
            })}
        </svg>
        <div>
          <p aria-live="polite" className="md:min-h-36">
            {isBroken ? failure.result : topology.detail}
          </p>
          <button
            type="button"
            aria-pressed={isBroken}
            onClick={() => setIsBroken(!isBroken)}
            className="mt-4 rounded-full bg-accent px-4 py-2 font-semibold text-on-accent hover:opacity-90"
          >
            {isBroken ? "ซ่อมกลับ" : failure.label}
          </button>
        </div>
      </div>
    </div>
  );
}
