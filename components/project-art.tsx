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

function Assembly() {
  return (
    <g transform="translate(275 104)" stroke="#095555" strokeLinejoin="round" strokeWidth="1.4">
      <path d="M-300 111L300 -111M-300 -111L300 111M-125 -60V60M125 -60V60M0 -110V110" strokeDasharray="4 5" opacity=".6"/>
      {[1,0,-1].map(level => (
        <g key={level} className="plate" style={{ translate: `0 calc(${level} * var(--plate-gap, 49px))` }}>
          <path d="M-125 0V10L0 56 125 10V0" fill="#098080" />
          <path d="M-125 0V10L0 56V46Z" fill="#05494a" />
          <path d="M-125 0L0 -46 125 0 0 46Z" fill={["#f6ffff","#67dbda","#21b5b5"][level+1]} />
          {level === -1 && (
            <g transform="matrix(1 .37 -1 .37 0 0)" strokeWidth="2">
              {[-20,0,20].map((x,i) => (
                <g key={x}>
                  <path d={`M${x} -30v60`} />
                  <circle cx={x} cy={[-12,14,-6][i]} r="7" fill="#25afb0" />
                </g>
              ))}
            </g>
          )}
        </g>
      ))}
    </g>
  )
}

function Metrics() {
  const heights = [46,65,88,63,79,102,82,120,104,147]
  const trend = "M214 131 Q246 130 270 98 T338 85 T412 66 T490 31"
  return (
    <>
      <g transform="translate(126 110) rotate(-90)" strokeWidth="13" strokeLinecap="round">
        {[78,56,34].map((r,i) => (
          <g key={r}>
            <circle r={r} stroke="#235859" />
            <circle className="meter" r={r} pathLength="100" strokeDasharray={`${82-i*16} 100`} stroke={["#74f9ec","#25afb0","white"][i]} />
          </g>
        ))}
      </g>
      {heights.map((height,i) => <rect className="bar" key={i} x={228+i*27} y={190-height} width="16" height={height} rx="3" fill="#25afb0" opacity={.42+i*.05} />)}
      <path d={trend} stroke="white" strokeWidth="3" />
      <circle className="pulse" cx="490" cy="31" r="11" fill="#8effff55" />
      <circle cx="490" cy="31" r="5" fill="white" />
    </>
  )
}

const illustrations = { terrain: Terrain, signal: Signal, assembly: Assembly, metrics: Metrics }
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
