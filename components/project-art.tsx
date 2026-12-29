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

// Separate input rows converge into three ordered bands.
function Report() {
  return (
    <g strokeLinecap="round">
      {Array.from({ length: 15 }, (_, i) => {
        const y = 12 + i * 14
        const band = Math.floor(i / 5)
        const end = 75 + band * 27 + (i % 5) * 4
        const start = 105 + (i * 37) % 86
        const color = ["#149999", "#075354", "#118384"][band]
        const path = `M${start} ${y} C265 ${y} 297 ${end} 420 ${end} H560`
        return (
          <g key={i} stroke={color}>
            <path d={`M-30 ${y} H${start - 14}`} strokeWidth="6" strokeDasharray="24 10 6 10 40 10" strokeDashoffset={i * 17} />
            <circle cx={start} cy={y} r="3.5" fill={color} />
            <path d={path} strokeWidth="1.8" />
            <path className="data-flow" d={path} pathLength="1" stroke="white" strokeWidth="3" style={{ animationDelay: `${(i * 73) % 480}ms` }} />
          </g>
        )
      })}
    </g>
  )
}

// Streamlines bend around the negative space of a wing section.
function Airflow() {
  return (
    <>
      {Array.from({ length: 28 }, (_, i) => {
        const y = 2 + i * 8
        const upper = i < 14
        const bend = upper ? (i + 1) * -5 : (28 - i) * 2
        const path = `M-10 ${y} C82 ${y} 112 ${y + bend} 213 ${y + bend} S388 ${y + 14} 560 ${y - 8}`
        return (
          <g key={i}>
            <path d={path} stroke={upper ? "#5ededd" : "#2fb7b9"} strokeWidth={i % 4 ? 1 : 1.8} opacity=".8" />
            {i % 3 === 1 && (
              <path className="slipstream" d={path} pathLength="1" stroke="white" strokeWidth="2.5" strokeLinecap="round" style={{ animationDelay: `${(i * 113) % 650}ms` }} />
            )}
          </g>
        )
      })}
      <path d="M-10 110C114 110 118 58 219 58S393 151 560 106" stroke="white" strokeDasharray="5 6" strokeWidth="1.5" />
      <circle className="pulse" cx="219" cy="58" r="15" fill="#54bebe55" stroke="#9affff" />
      <circle cx="219" cy="58" r="5" fill="white" />
    </>
  )
}

const illustrations = { report: Report, terrain: Terrain, aircraft: Airflow, signal: Signal }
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
