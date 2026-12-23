export function Crescent() {
  return (
    <svg
      viewBox="0 0 100 100"
      aria-hidden="true"
      className="season-crescent pointer-events-none absolute right-3 top-28 size-14 sm:size-20 md:top-40 lg:right-auto lg:left-6 lg:size-24"
    >
      <defs>
        <linearGradient id="crescent-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f0c14b" />
          <stop offset="1" stopColor="#b9770e" />
        </linearGradient>
      </defs>
      <path
        d="M62 10 A40 40 0 1 0 90 66 A32 32 0 1 1 62 10z"
        fill="url(#crescent-gold)"
        stroke="#92610a"
        strokeWidth="1.5"
      />
      <path
        d="M80 20 l2.4 5.6 6 .6 -4.6 4 1.4 5.9 -5.2 -3.1 -5.2 3.1 1.4 -5.9 -4.6 -4 6 -.6z"
        fill="#d99a1c"
        stroke="#92610a"
        strokeWidth="1"
      />
    </svg>
  )
}
