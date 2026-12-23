const baubles = [
  { x: 28, y: 52, c: '#c8102e' },
  { x: 92, y: 40, c: '#d99a1c' },
  { x: 160, y: 46, c: '#c8102e' },
  { x: 228, y: 40, c: '#d99a1c' },
  { x: 292, y: 52, c: '#c8102e' },
]

export function ChristmasFrame() {
  return (
    <svg viewBox="0 0 320 240" className="absolute inset-0 size-full" aria-hidden="true">
      <rect x="3" y="3" width="314" height="234" rx="14" fill="none" stroke="#d99a1c" strokeWidth="2" />
      <path
        d="M4 24 Q80 62 160 30 T316 24"
        fill="none"
        stroke="#1f6b3a"
        strokeWidth="9"
        strokeLinecap="round"
      />
      {[20, 56, 100, 140, 184, 224, 268, 300].map((x, i) => (
        <path
          key={x}
          d={`M${x} ${34 + (i % 2) * 10} q10 -14 20 0 q-10 14 -20 0z`}
          fill="#2f8f4e"
          stroke="#14532d"
          strokeWidth="1"
        />
      ))}
      {baubles.map((b) => (
        <g key={b.x}>
          <line x1={b.x} y1={b.y - 6} x2={b.x} y2={b.y + 4} stroke="#d99a1c" strokeWidth="1.5" />
          <circle cx={b.x} cy={b.y + 12} r="9" fill={b.c} stroke="#7f1d1d" strokeWidth="1" />
          <circle cx={b.x - 3} cy={b.y + 9} r="2.5" fill="#fff" opacity="0.6" />
        </g>
      ))}
      {[120, 150, 200].map((x) => (
        <circle key={x} cx={x} cy={44} r="3.5" fill="#c8102e" />
      ))}
    </svg>
  )
}

export function NewYearFrame() {
  const dots = [
    [30, 70, '#d99a1c'], [290, 90, '#1e3a8a'], [50, 200, '#d99a1c'],
    [270, 210, '#f0c14b'], [160, 14, '#d99a1c'], [300, 40, '#f0c14b'], [18, 120, '#1e3a8a'],
  ] as const
  const rays = Array.from({ length: 12 }, (_, i) => (i * Math.PI) / 6)

  return (
    <svg viewBox="0 0 320 240" className="absolute inset-0 size-full" aria-hidden="true">
      <rect x="3" y="3" width="314" height="234" rx="14" fill="none" stroke="#d99a1c" strokeWidth="2" />
      <rect x="9" y="9" width="302" height="222" rx="10" fill="none" stroke="#f0c14b" strokeWidth="1" strokeDasharray="2 5" />
      {[[22, 22], [298, 22], [22, 218], [298, 218]].map(([cx, cy]) => (
        <g key={`${cx}-${cy}`} stroke="#d99a1c" strokeWidth="2" strokeLinecap="round">
          {rays.map((a, i) => (
            <line
              key={i}
              x1={cx + Math.cos(a) * 5}
              y1={cy + Math.sin(a) * 5}
              x2={cx + Math.cos(a) * (i % 2 ? 11 : 17)}
              y2={cy + Math.sin(a) * (i % 2 ? 11 : 17)}
            />
          ))}
          <circle cx={cx} cy={cy} r="3" fill="#f0c14b" stroke="none" />
        </g>
      ))}
      {dots.map(([x, y, c]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width="6" height="3" fill={c} transform={`rotate(${(x + y) % 90} ${x} ${y})`} />
      ))}
    </svg>
  )
}
