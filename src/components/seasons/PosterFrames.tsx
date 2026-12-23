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

const heartPath = (x: number, y: number, s: number) =>
  `M${x} ${y + s * 0.35} C${x - s * 0.6} ${y - s * 0.1} ${x - s * 0.35} ${y - s * 0.6} ${x} ${y - s * 0.25} C${x + s * 0.35} ${y - s * 0.6} ${x + s * 0.6} ${y - s * 0.1} ${x} ${y + s * 0.35}z`

function Rose({ cx, cy, r }: { cx: number; cy: number; r: number }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill="#be123c" stroke="#7f1d1d" strokeWidth="1" />
      <path
        d={`M${cx - r * 0.6} ${cy} a${r * 0.6} ${r * 0.6} 0 1 1 ${r * 0.9} ${r * 0.5} M${cx - r * 0.25} ${cy - r * 0.1} a${r * 0.3} ${r * 0.3} 0 1 1 ${r * 0.4} ${r * 0.3}`}
        fill="none"
        stroke="#fda4af"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </g>
  )
}

export function ValentinesFrame() {
  const hearts = [
    [60, 14, 9, '#f472b6'], [140, 12, 7, '#e11d48'], [232, 14, 8, '#f9a8c0'],
    [14, 100, 8, '#e11d48'], [306, 120, 9, '#f472b6'], [18, 190, 7, '#f9a8c0'], [302, 200, 8, '#be123c'],
  ] as const

  return (
    <svg viewBox="0 0 320 240" className="absolute inset-0 size-full" aria-hidden="true">
      <rect x="3" y="3" width="314" height="234" rx="14" fill="none" stroke="#be123c" strokeWidth="2" />
      <path d="M6 232 Q60 190 110 226 T214 224 T314 214" fill="none" stroke="#2f8f4e" strokeWidth="3" strokeLinecap="round" />
      <path d="M314 8 Q270 40 300 70 T286 120" fill="none" stroke="#2f8f4e" strokeWidth="3" strokeLinecap="round" />
      {[[40, 210], [96, 218], [150, 212], [200, 220], [262, 216]].map(([x, y], i) => (
        <path key={x} d={`M${x} ${y} q8 -12 16 0 q-8 10 -16 0z`} fill="#2f8f4e" stroke="#14532d" strokeWidth="1" transform={`rotate(${i % 2 ? 20 : -20} ${x} ${y})`} />
      ))}
      <Rose cx={24} cy={214} r={13} />
      <Rose cx={296} cy={26} r={12} />
      <Rose cx={296} cy={222} r={10} />
      {hearts.map(([x, y, s, c]) => (
        <path key={`${x}-${y}`} d={heartPath(x, y, s * 2)} fill={c} />
      ))}
    </svg>
  )
}

function Egg({ cx, cy, c, band }: { cx: number; cy: number; c: string; band: string }) {
  return (
    <g>
      <ellipse cx={cx} cy={cy} rx="10" ry="13" fill={c} stroke="#6b4a8c" strokeWidth="1" />
      <path d={`M${cx - 9.5} ${cy - 2} q4.75 -4 9.5 0 t9.5 0`} fill="none" stroke={band} strokeWidth="2" />
      <path d={`M${cx - 8} ${cy + 5} q4 -3 8 0 t8 0`} fill="none" stroke="#ffffff" strokeWidth="1.5" opacity="0.8" />
    </g>
  )
}

function Blossom({ cx, cy, c }: { cx: number; cy: number; c: string }) {
  return (
    <g>
      {[0, 72, 144, 216, 288].map((a) => (
        <ellipse key={a} cx={cx} cy={cy - 7} rx="4.5" ry="7" fill={c} stroke="#6b4a8c" strokeWidth="0.8" transform={`rotate(${a} ${cx} ${cy})`} />
      ))}
      <circle cx={cx} cy={cy} r="3.5" fill="#f4c542" />
    </g>
  )
}

export function EasterFrame() {
  return (
    <svg viewBox="0 0 320 240" className="absolute inset-0 size-full" aria-hidden="true">
      <rect x="3" y="3" width="314" height="234" rx="14" fill="none" stroke="#8b5fbf" strokeWidth="2" />
      <path d="M6 226 Q80 204 160 224 T314 220" fill="none" stroke="#5fa86b" strokeWidth="5" strokeLinecap="round" />
      {[28, 70, 120, 170, 214, 262, 296].map((x, i) => (
        <path key={x} d={`M${x} ${222 - (i % 2) * 4} q4 -22 ${i % 2 ? 8 : -8} -30`} fill="none" stroke="#5fa86b" strokeWidth="2" strokeLinecap="round" />
      ))}
      <Blossom cx={34} cy={192} c="#c9a7ee" />
      <Blossom cx={124} cy={188} c="#f48fb8" />
      <Blossom cx={216} cy={190} c="#f7d774" />
      <Blossom cx={302} cy={192} c="#c9a7ee" />
      <Egg cx={80} cy={208} c="#f7d774" band="#8b5fbf" />
      <Egg cx={166} cy={210} c="#f4b6d2" band="#5fa86b" />
      <Egg cx={258} cy={208} c="#bfe3c6" band="#f48fb8" />
      <Blossom cx={22} cy={28} c="#f48fb8" />
      <Blossom cx={298} cy={26} c="#f7d774" />
      <Blossom cx={52} cy={14} c="#c9a7ee" />
      <Blossom cx={268} cy={12} c="#c9a7ee" />
    </svg>
  )
}

export function FlagFrame() {
  const pennants = [24, 62, 100, 138, 176, 214, 252, 290]
  const tones = ['#111111', '#bb1a1a', '#006600']
  return (
    <svg viewBox="0 0 320 240" className="absolute inset-0 size-full" aria-hidden="true">
      <rect x="3" y="3" width="314" height="234" rx="14" fill="none" stroke="#111111" strokeWidth="3" />
      <rect x="7" y="7" width="306" height="226" rx="11" fill="none" stroke="#ffffff" strokeWidth="1.5" />
      <rect x="10.5" y="10.5" width="299" height="219" rx="9" fill="none" stroke="#bb1a1a" strokeWidth="3" />
      <rect x="14" y="14" width="292" height="212" rx="7" fill="none" stroke="#ffffff" strokeWidth="1.5" />
      <rect x="17.5" y="17.5" width="285" height="205" rx="5" fill="none" stroke="#006600" strokeWidth="3" />
      <path d="M14 24 Q160 44 306 24" fill="none" stroke="#ffffff" strokeWidth="1.5" />
      {pennants.map((x, i) => {
        const y = 24 + 20 * Math.sin(((x - 14) / 292) * Math.PI) * 0.9 + 0
        return (
          <path
            key={x}
            d={`M${x} ${y} h16 l-8 17z`}
            fill={tones[i % 3]}
            stroke="#ffffff"
            strokeWidth="1"
          />
        )
      })}
    </svg>
  )
}

export function EidFrame() {
  const stars = [[44, 52], [276, 96], [30, 120], [292, 160], [58, 30]] as const
  return (
    <svg viewBox="0 0 320 240" className="absolute inset-0 size-full" aria-hidden="true">
      <path
        d="M5 234 V100 Q5 5 160 5 Q315 5 315 100 V234"
        fill="none"
        stroke="#d99a1c"
        strokeWidth="3"
      />
      <path
        d="M12 234 V100 Q12 13 160 13 Q308 13 308 100 V234"
        fill="none"
        stroke="#047857"
        strokeWidth="2"
      />
      <path
        d="M18 234 V100 Q18 20 160 20 Q302 20 302 100 V234"
        fill="none"
        stroke="#f0c14b"
        strokeWidth="1"
        strokeDasharray="2 5"
      />
      <line x1="160" y1="5" x2="160" y2="40" stroke="#b9770e" strokeWidth="1.5" />
      <g transform="translate(160 40)">
        <rect x="-3" y="0" width="6" height="3" fill="#b9770e" />
        <path d="M-9 8 Q0 2 9 8 L7 11 H-7z" fill="#b9770e" />
        <path d="M-7 11 H7 Q11 25 7 38 H-7 Q-11 25 -7 11z" fill="#f0c14b" stroke="#b9770e" strokeWidth="1.2" />
        <path d="M0 11 V38 M-4 11 Q-6 25 -4 38 M4 11 Q6 25 4 38" stroke="#b9770e" strokeWidth="0.8" fill="none" />
        <rect x="-7" y="38" width="14" height="4" fill="#047857" />
      </g>
      <path
        d="M262 40 A17 17 0 1 0 276 66 A13 13 0 1 1 262 40z"
        fill="#d99a1c"
        stroke="#92610a"
        strokeWidth="1"
      />
      {stars.map(([x, y]) => (
        <path
          key={`${x}-${y}`}
          d={`M${x} ${y - 6} l1.8 4.2 4.5 .4 -3.4 3 1 4.4 -3.9 -2.3 -3.9 2.3 1 -4.4 -3.4 -3 4.5 -.4z`}
          fill="#d99a1c"
        />
      ))}
    </svg>
  )
}
