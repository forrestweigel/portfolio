import { ArrowRight, Check, ChevronDown } from "lucide-react"
import { useId } from "react"

function Terrain() {
  const contour = "M-105 10 C-114 -53 -33 -39 -29 -82 S69 -106 85 -40 S160 22 99 60 S38 45 -15 78 S-104 82 -105 10Z"
  const route = "M-10 198 L112 114 217 150 335 66 440 108 560 24"
  return (
    <>
      {[[74, 23, 22], [322, 248, -34], [535, -65, 45]].map(([x,y,angle]) => (
        <g key={x} transform={`translate(${x} ${y}) rotate(${angle})`} stroke="#60dada" strokeOpacity=".55">
          {Array.from({ length: 18 }, (_, i) => (
            <path key={i} d={contour} transform={`scale(${0.15 + i * 0.091})`} vectorEffect="non-scaling-stroke" strokeWidth={i % 5 ? 0.6 : 1.4} />
          ))}
        </g>
      ))}
      <path d={route} stroke="white" strokeDasharray="5 5" strokeWidth="1.6" />
      <path className="trace" d={route} stroke="#42ffff" strokeWidth="3" pathLength="1" />
      {[[112,114],[217,150],[335,66],[440,108]].map(([x,y]) => (
        <g key={x} transform={`translate(${x} ${y})`}>
          <circle className="pulse" r="19" stroke="#87ffff" fill="#25afb055" />
          <circle r="6" fill="white" stroke="#015354" strokeWidth="3" />
        </g>
      ))}
    </>
  )
}

function Signal() {
  return (
    <>
      <path d="M0 110H550" stroke="#146364" opacity=".5" />
      <g className="wave">
        {Array.from({ length: 139 }, (_, i) => {
          const peak = Math.sin(i * .076) ** 6
          const height = 5 + (12 + 77 * peak) * (.6 + .4 * Math.cos(i * 2.1))
          return <path key={i} d={`M${i * 5} ${110 - height}v${2 * height}`} stroke={i % 83 < 40 ? "#075454" : "#159899"} strokeWidth="3" strokeLinecap="round" />
        })}
      </g>
      <path d="M275 10V210" stroke="#0c5556" strokeDasharray="3 4" />
      <circle cx="275" cy="110" r="6" fill="#085c5c" stroke="white" strokeWidth="3" />
    </>
  )
}

function Report() {
  return (
    <g stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
      <rect x="62" y="30" width="177" height="160" rx="10" fill="#087475" />
      <rect x="56" y="24" width="177" height="160" rx="10" fill="#f6ffff" />
      <path d="M57 51H232" />
      {[71,81,91].map(x => <circle key={x} cx={x} cy="38" r="3" stroke="none" fill="#149898" />)}
      {[66,104].map((y,i) => (
        <g key={y} transform={`translate(73 ${y})`}>
          <rect width="143" height="26" rx="4" fill="#d9f6f5" stroke="#4eb2b3" />
          <path className="entry" pathLength="1" d={i ? "M11 13H82" : "M11 13H115"} strokeWidth="5" />
          {i === 1 && <ChevronDown x="118" y="4" size={18} />}
        </g>
      ))}
      <rect x="73" y="147" width="18" height="18" rx="3" fill="#087475" />
      <Check x="74" y="148" size={16} color="white" strokeWidth={3} />
      <path d="M101 156H133" strokeWidth="4" />
      <rect x="161" y="145" width="55" height="22" rx="6" fill="#25afb0" stroke="none" />
      <ArrowRight className="report-arrow" x="258" y="82" size={54} strokeWidth={1.6} />
      <g transform="translate(348 24)">
        <rect x="-9" y="9" width="131" height="160" rx="6" fill="#199899" />
        <g className="report-sheet">
          <path d="M0 0H100L133 33V160H0Z" fill="white" />
          <path d="M100 0V33H133Z" fill="#65d1cf" />
          <path d="M18 28H69" strokeWidth="7" />
          <path d="M18 55H114M18 69H114M18 83H83M18 110H114M18 124H114M18 138H65" stroke="#339999" strokeWidth="4" />
          <circle cx="123" cy="142" r="23" fill="#075757" />
          <Check x="108" y="127" size={30} color="white" strokeWidth={3} />
        </g>
      </g>
    </g>
  )
}

function Aircraft() {
  return (
    <g transform="translate(275 110)" stroke="#92efeb" strokeLinejoin="round">
      <path d="M-260 0H260M0 -110V110M-225 -33V33M225 -33V33" strokeDasharray="4 6" opacity=".55" />
      <circle r="98" strokeDasharray="2 7" fill="none" opacity=".6" />
      <g className="airframe" strokeWidth="1.4">
        <path d="M-6 9L-3 85H3L6 9Z" fill="#78cbca" />
        {[-1,1].map(side => (
          <g key={side} transform={`scale(${side} 1)`}>
            <path d="M0 72L52 58 49 74 0 94Z" fill="#a6e6e4" />
            <path d="M0 87L49 69" stroke="#0c6265" />
            <rect x="81" y="-70" width="7" height="122" rx="3" fill="#198182" />
            <path d="M0 -32L131 -32 209 -21 219 -30 218 -6 140 5 0 7Z" fill="#d7faf7" />
            <path d="M12 -5L140 -7 215 -15 218 -6 140 5 12 7Z" fill="#46b5b4" />
            <path d="M131 -32L133 5M36 -32V6M202 -22L203 -5" stroke="#138486" />
            {[-67,49].map(y => (
              <g key={y} transform={`translate(84 ${y})`}>
                <circle r="35" strokeDasharray="3 4" fill="#07767855" />
                <g className="rotor">
                  <path d="M-31 -12Q-26 -18 0 0Q29 7 31 12Q26 18 0 0Q-29 -7 -31 -12Z" fill="white" />
                  <circle r="5" fill="#075556" />
                </g>
              </g>
            ))}
          </g>
        ))}
        <path d="M0 -78C-22 -76 -19 -4 -7 24L0 33 7 24C19 -4 22 -76 0 -78Z" fill="#efffff" />
        <path d="M-11 -48Q0 -76 11 -48L9 -36H-9Z" fill="#187475" />
        <path d="M-10 -25H10M-9 6H9" stroke="#148384" />
      </g>
    </g>
  )
}

const illustrations = { report: Report, terrain: Terrain, aircraft: Aircraft, signal: Signal }
export type Illustration = keyof typeof illustrations

export function ProjectArt({ kind }: { kind: Illustration }) {
  const grid = useId()
  const Art = illustrations[kind]
  return (
    <svg className={`project-art ${kind}`} viewBox="0 0 550 220" aria-hidden fill="none">
      <defs>
        <pattern id={grid} width="25" height="25" patternUnits="userSpaceOnUse">
          <path d="M0 25V0H25" stroke="currentColor" opacity=".12" />
          <circle r="1.8" fill="currentColor" opacity=".3" />
        </pattern>
      </defs>
      <rect width="550" height="220" fill={`url(#${grid})`} />
      <Art />
    </svg>
  )
}
