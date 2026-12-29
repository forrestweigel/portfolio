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
      <path className="route-trace" d={route} pathLength="100" stroke="#87ffff" strokeWidth="3.5" strokeLinecap="round" strokeDasharray="14 100" strokeDashoffset="14" />
      <g fill="white" stroke="#6ff" strokeWidth="4" strokeOpacity=".25">
        {[0, 1, 2, 3].map(i => <circle className="map-dot" key={i} r="2.5" opacity="0" />)}
      </g>
      {[[112,114],[217,150],[335,66],[440,108]].map(([x,y]) => (
        <g key={x} transform={`translate(${x} ${y})`}>
          <circle r="19" stroke="#87ffff" fill="#25afb055" />
          <circle r="6" fill="white" stroke="#015354" strokeWidth="3" />
        </g>
      ))}
    </>
  )
}

// Each peak drifts a few pixels and rises on its own rhythm.
const peaks = [
  // center, width, height, cycles, phase
  [35, 28, 22, 3, 0],
  [110, 35, 77, 2, 1.6],
  [157, 29, 31, 3, 4],
  [228, 22, 24, 4, 2],
  [320, 47, 47, 2, 5],
  [380, 27, 76, 3, 3],
  [462, 23, 17, 3, 1],
  [528, 38, 39, 2, 3],
]

function signalHeight(x: number, time?: number) {
  return peaks.reduce((sum, [center, width, height, cycles, phase]) => {
    const angle = (time ?? 0) * cycles + phase
    const shift = time === undefined ? 0 : 8 * Math.cos(angle)
    const amplitude = time === undefined ? height : height * (0.88 + 0.22 * Math.sin(angle))
    return sum + amplitude * Math.exp(-(((x - center - shift) / width) ** 2))
  }, 9)
}

function Signal() {
  const bars = useRef<SVGGElement>(null)
  const visible = useInView(bars)

  useEffect(() => {
    if (!visible || !bars.current) return
    const paths = Array.from(bars.current.children)
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)")
    let animations: Animation[] = []

    function syncMotion() {
      animations.forEach(animation => animation.cancel())
      if (!motion.matches) return
      // Sample one seamless loop and let the browser interpolate between samples.
      animations = paths.map((path, i) => {
        const x = i * 5
        const base = signalHeight(x)
        const transform = Array.from({ length: 121 }, (_, frame) =>
          `scaleY(${signalHeight(x, frame * Math.PI / 60) / base})`
        )
        return path.animate({ transform }, { duration: 36000, iterations: Infinity })
      })
    }

    syncMotion()
    motion.addEventListener("change", syncMotion)
    return () => {
      motion.removeEventListener("change", syncMotion)
      animations.forEach(animation => animation.cancel())
    }
  }, [visible])

  return (
    <>
      <path d="M0 110H550" stroke="#146364" opacity=".5" />
      <g ref={bars} className="bars" strokeWidth="3" strokeLinecap="round">
        {Array.from({ length: 111 }, (_, i) => {
          const x = i * 5
          const height = signalHeight(x)
          return <path key={x} d={`M${x} ${110 - height}v${2 * height}`} stroke={x < 195 || x > 425 ? "#075454" : "#159899"} />
        })}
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

function Mosaic() {
  return (
    <g transform="translate(5 20)">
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
      <circle className="ring" style={{ animationDuration: "110s" }} r="158" strokeWidth="10" pathLength="180" strokeDasharray=".22 .78" opacity=".55" />
      <circle r="135" opacity=".55" />
      <g>
        <circle className="ring" style={{ animationDuration: "68s" }} r="117" stroke="#27b6b6" strokeWidth="18" pathLength="360" strokeDasharray="52 8 12 8 74 26" />
        <circle className="ring" style={{ animationDuration: "84s" }} r="92" strokeWidth="5" pathLength="120" strokeDasharray=".3 .7" />
      </g>
      <g transform="scale(1 -1)">
        <circle className="ring" style={{ animationDuration: "50s" }} r="65" strokeWidth="3" pathLength="360" strokeDasharray="82 38" />
        <circle r="65" opacity=".3" />
        <circle className="ring" style={{ animationDuration: "34s" }} r="50" strokeWidth="9" stroke="#42d0ce" pathLength="360" strokeDasharray="35 10 25 110" />
      </g>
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

export function ProjectArt({ kind }: { kind: Illustration }) {
  const grid = useId()
  const Art = illustrations[kind]
  const ref = useRef<SVGSVGElement>(null)
  const visible = useInView(ref)
  const lastField = useRef(-1)

  useEffect(() => {
    const svg = ref.current
    if (!svg || !visible || (kind !== "report" && kind !== "terrain")) return

    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)")
    const fields = svg.querySelectorAll("g rect")
    const dots = svg.querySelectorAll(".map-dot")
    let nextDot = 0
    let timer: number

    function tick() {
      if (kind === "report") {
        // Sample the remaining fields without retrying the previous one.
        const last = lastField.current
        const index = Math.floor(Math.random() * (fields.length - (last < 0 ? 0 : 1)))
        const next = last >= 0 && index >= last ? index + 1 : index
        lastField.current = next
        fields[next].animate(
          { transform: ["perspective(300px) rotateY(0deg)", "perspective(300px) rotateY(180deg)"] },
          { duration: 600, easing: "ease-in-out" }
        )
      } else {
        const dot = dots[nextDot++ % dots.length]
        dot.setAttribute("cx", String(10 + Math.random() * 530))
        dot.setAttribute("cy", String(10 + Math.random() * 200))
        dot.animate({ opacity: [0, 1, 0.35, 0.8, 0] }, 1200)
      }
      timer = window.setTimeout(tick, kind === "report" ? 1050 + Math.random() * 1650 : 340 + Math.random() * 550)
    }

    function syncMotion() {
      window.clearTimeout(timer)
      if (motion.matches) timer = window.setTimeout(tick, 300 + Math.random() * 700)
      else svg?.querySelectorAll("g rect, .map-dot").forEach(el => el.getAnimations().forEach(a => a.cancel()))
    }

    syncMotion()
    motion.addEventListener("change", syncMotion)
    return () => {
      window.clearTimeout(timer)
      motion.removeEventListener("change", syncMotion)
    }
  }, [visible, kind])

  return (
    <svg ref={ref} data-visible={visible} className={`project-art ${kind}`} viewBox="0 0 550 220" aria-hidden fill="none">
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
