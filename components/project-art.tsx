import { useEffect, useId, useRef } from "react"
import { useInView } from "motion/react"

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
      <path className="trace" strokeDasharray=".07 1" strokeDashoffset=".08" d={route} stroke="#42ffff" strokeWidth="3" pathLength="1" />
      {[[112,114],[217,150],[335,66],[440,108]].map(([x,y]) => (
        <g key={x} transform={`translate(${x} ${y})`}>
          <circle r="19" stroke="#87ffff" fill="#25afb055" />
          <circle r="6" fill="white" stroke="#015354" strokeWidth="3" />
        </g>
      ))}
    </>
  )
}

function useRandomFlip(running: boolean) {
  const group = useRef<SVGGElement>(null)
  const previous = useRef(-1)

  useEffect(() => {
    if (!running || !group.current) return
    const fields = group.current.querySelectorAll("rect")
    if (fields.length < 2) return

    let timer: number
    let active: SVGGraphicsElement | undefined
    function scheduleNext() {
      active?.classList.remove("flip")
      timer = window.setTimeout(flip, 1200)
    }

    function flip() {
      // Draw uniformly from all indices except the last one.
      const last = previous.current
      const choice = Math.floor(Math.random() * (fields.length - (last < 0 ? 0 : 1)))
      previous.current = last >= 0 && choice >= last ? choice + 1 : choice
      active = fields[previous.current]
      active.classList.add("flip")
      active.addEventListener("animationend", scheduleNext, { once: true })
    }

    timer = window.setTimeout(flip, 600)
    return () => {
      window.clearTimeout(timer)
      active?.removeEventListener("animationend", scheduleNext)
      active?.classList.remove("flip")
    }
  }, [running])

  return group
}

function Signal() {
  const bars = useRef<SVGGElement>(null)
  const barCount = 111
  // Four waves share a cycle. Refresh each peak just as its wave enters from the left.
  const staggerMs = 1400 / 37
  const triggers = [0, 37, 74, 110]

  function choosePeak(index: number) {
    const style = bars.current?.style
    if (!style) return

    const previous = Number(style.getPropertyValue(`--peak-${(index + 3) % 4}`))
    let peak = 2.5 + Math.random() * 2
    if (Math.abs(peak - previous) < .5) peak += peak < 3.5 ? 1 : -1
    style.setProperty(`--peak-${index}`, String(peak))
  }

  useEffect(() => {
    // The negative delays start with waves already crossing the chart.
    for (const index of [1, 2, 3, 0]) choosePeak(index)
  }, [])

  return (
    <>
      <path d="M0 110H550" stroke="#146364" opacity=".5" />
      <g ref={bars} className="wave-bars" strokeWidth="3" strokeLinecap="round">
        {Array.from({ length: barCount }, (_, i) => (
          <path
            key={i}
            d={`M${i * 5} 90v40`}
            stroke="currentColor"
            color={i % 83 < 40 ? "#075454" : "#159899"}
            style={{ animationDelay: `${Math.round(i * staggerMs) - 5600}ms` }}
            onAnimationIteration={triggers.includes(i) ? () => choosePeak(triggers.indexOf(i)) : undefined}
          />
        ))}
      </g>
      <path d="M275 10V210" stroke="#0c5556" strokeDasharray="3 4" />
      <circle cx="275" cy="110" r="6" fill="#085c5c" stroke="white" strokeWidth="3" />
    </>
  )
}

// Each row is composed of individual data points and merged cells.
const rows = [
  [1, 1, 1, 1, 2, 1, 3, 1, 2, 1, 1],
  [1, 1, 2, 1, 1, 3, 2, 1, 3],
  [1, 1, 1, 2, 1, 2, 1, 3, 1, 2],
  [1, 1, 1, 1, 3, 1, 2, 2, 3],
  [1, 1, 2, 1, 2, 2, 3, 1, 2],
]
const inks = ["#076162", "#25afb0", "#73d4cf", "#fff", "#0b8989"]

function Mosaic({ running }: { running: boolean }) {
  const group = useRandomFlip(running)
  return (
    <g ref={group} transform="translate(5 20)">
      {rows.map((widths, row) => (
        <g key={row} transform={`translate(0 ${row * 36})`}>
          {widths.map((width, index) => {
            const column = widths.slice(0, index).reduce((sum, value) => sum + value, 0)
            const inset = column < 4 ? (5 - column) * 2 : 0
            const ink = inks[(index * 3 + row * 2 + width) % inks.length]
            return (
              <rect
                key={index}
                x={column * 36 + 3 + inset}
                y={3 + inset}
                width={width * 36 - 6 - inset * 2}
                height={30 - inset * 2}
                rx={3}
                fill={ink}
              />
            )
          })}
        </g>
      ))}
    </g>
  )
}

function Calibration() {
  return (
    <g transform="translate(275 110)" stroke="currentColor">
      <circle r="196" opacity=".25" />
      <circle r="158" strokeWidth="10" pathLength="180" strokeDasharray=".22 .78" opacity=".55" />
      <circle r="135" opacity=".55" />
      <g className="dial">
        <circle r="117" stroke="#27b6b6" strokeWidth="18" pathLength="360" strokeDasharray="52 8 12 8 74 26" />
        <circle r="92" strokeWidth="5" pathLength="120" strokeDasharray=".3 .7" />
        <path d="M-6 -84H6L0 -74Z" fill="white" stroke="none" />
      </g>
      <g transform="scale(1 -1)"><g className="dial inner">
        <circle r="65" strokeWidth="3" pathLength="360" strokeDasharray="82 38" />
        <circle r="65" opacity=".3" />
        <circle cx="65" r="6" fill="white" />
        <circle r="50" strokeWidth="9" stroke="#42d0ce" pathLength="360" strokeDasharray="35 10 25 110" />
      </g></g>
      {[-1, 1].map(side => (
        <g key={side} transform={`scale(${side} 1)`}>
          <path d="M104 0H282M165 -8V8M219 -8V8M245 -4V4" />
        </g>
      ))}
    </g>
  )
}

const illustrations = { report: Mosaic, terrain: Terrain, aircraft: Calibration, signal: Signal }
export type Illustration = keyof typeof illustrations

export function ProjectArt({ kind, paused }: { kind: Illustration; paused: boolean }) {
  const svg = useRef<SVGSVGElement>(null)
  const visible = useInView(svg)
  const running = visible && !paused
  const grid = useId()
  const Art = illustrations[kind]
  return (
    <svg ref={svg} data-running={running} className={`project-art ${kind}`} viewBox="0 0 550 220" aria-hidden fill="none">
      <defs>
        <pattern id={grid} width="25" height="25" patternUnits="userSpaceOnUse">
          <path d="M0 25V0H25" stroke="currentColor" opacity=".12" />
          <circle r="1.8" fill="currentColor" opacity=".3" />
        </pattern>
      </defs>
      <rect width="550" height="220" fill={`url(#${grid})`} />
      <Art running={running} />
    </svg>
  )
}
