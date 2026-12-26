const stars = [
  [60, 60, 2],
  [130, 120, 1.5],
  [200, 40, 2],
  [270, 95, 1.5],
  [455, 150, 2],
  [30, 170, 1.5],
];

/** เซิร์ฟเวอร์ตั้งอยู่บนก้อนเมฆ ดวงอาทิตย์เปลี่ยนเป็นดวงจันทร์ตามธีม */
export function SkyScene() {
  return (
    <svg viewBox="0 0 500 380" className="block w-full overflow-visible max-w-lg justify-self-center" aria-hidden>
      <circle cx="390" cy="85" r="48" fill="#ffc02e" className="dark:hidden" />
      <g className="hidden dark:inline">
        <path d="M425 108A50 50 0 1 1 372 38a40 40 0 0 0 53 70Z" fill="#ffe3a0" />
        {stars.map(([cx, cy, r]) => (
          <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={r} fill="#eaeeff" />
        ))}
      </g>

      <path
        className="animate-drift fill-cloud-back"
        d="M-20 400a72 72 0 0 1 56-122 86 86 0 0 1 156-46 70 70 0 0 1 118 6 78 78 0 0 1 138 36 66 66 0 0 1 72 126Z"
      />

      {[0, 1, 2].map((unit) => (
        <g key={unit} transform={`translate(165 ${128 + unit * 58})`}>
          <rect width="170" height="50" rx="9" className="fill-surface stroke-ink" strokeWidth="3" />
          <circle cx="24" cy="25" r="6" className="fill-accent" />
          <circle cx="44" cy="25" r="6" className="fill-line" />
          <path d="M84 18h64M84 32h64" className="stroke-ink" strokeWidth="3" strokeLinecap="round" />
        </g>
      ))}

      <path
        className="fill-cloud"
        d="M20 400a62 62 0 0 1 48-92 66 66 0 0 1 108-22 82 82 0 0 1 144 4 62 62 0 0 1 104 24 52 52 0 0 1 52 86Z"
      />
    </svg>
  );
}
