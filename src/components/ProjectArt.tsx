import type { Art } from '../data/profile'

// Decorative drawings, one per project. They are illustrations, not real results.
const glow = 'var(--color-glow)'
const range = (n: number) => Array.from({ length: n }, (_, i) => i)
const noise = (i: number) => Math.abs(Math.sin(i * 12.9898) * 43758.5453) % 1

const art: Record<Art, React.ReactNode> = {
  transit: (
    <>
      <g fill="none" strokeWidth="9" strokeLinejoin="round">
        <path d="M-20 90H210l110 110H620l90-90H1020" stroke="#4a4a52" />
        <path d="M-20 250H160L330 80H560l170 170H1020" stroke="#8b8b95" />
        <path d="M90-20V120l130 130H480L650 80H820l200 200" stroke={glow} />
      </g>
      <g fill="#050506" stroke="#fff" strokeWidth="5">
        {[[90, 90], [265, 145], [330, 80], [430, 200], [530, 200], [650, 80], [710, 110], [820, 80], [900, 250], [220, 250]].map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="11" />
        ))}
      </g>
    </>
  ),
  match: (
    <>
      {range(70).map((i) => <circle key={i} cx={noise(i) * 1000} cy={noise(i + 99) * 330} r={4 + noise(i + 7) * 5} fill="#5b5b64" />)}
      {[[610, 60], [690, 150], [600, 230], [390, 70], [370, 200]].map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <path d={`M500 140L${x} ${y}`} stroke={glow} strokeWidth="3" />
          <circle cx={x} cy={y} r="13" fill={glow} />
        </g>
      ))}
      <circle cx="500" cy="140" r="24" fill="#fff" />
    </>
  ),
  plate: (
    <>
      <circle cx="500" cy="190" r="168" fill="#1b1b1f" stroke="#5b5b64" strokeWidth="4" />
      <g fill="none" strokeWidth="46">
        <circle cx="500" cy="190" r="100" stroke="#3a3a41" />
        <path d="M500 90a100 100 0 0 1 87 150" stroke={glow} />
        <path d="M572 259a100 100 0 0 1-130 13" stroke="#fff" />
      </g>
      <g fill="none" stroke="#8b8b95" strokeWidth="10" strokeLinecap="round">
        <path d="M250 50v75a28 28 0 0 0 56 0V50M278 50v290M750 340V50c-42 22-52 88-42 140h42" />
      </g>
    </>
  ),
  split: (
    <>
      {range(6).map((i) => <path key={i} d={`M0 ${40 + i * 50}H1000`} stroke="#25252a" strokeWidth="2" />)}
      <path d="M40 290C230 290 270 70 400 70S570 290 760 290Z" fill="#8b8b95" opacity=".55" />
      <path d="M240 290C430 290 470 50 600 50S770 290 960 290Z" fill={glow} opacity=".75" />
      <path d="M400 30V290M600 30V290" stroke="#fff" strokeWidth="3" strokeDasharray="8 8" />
    </>
  ),
}

export default function ProjectArt({ name }: { name: Art }) {
  return (
    <svg viewBox="0 0 1000 340" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className="absolute inset-0 size-full">
      {art[name]}
    </svg>
  )
}
