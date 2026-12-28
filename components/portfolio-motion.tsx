"use client"

import { useEffect, useRef } from "react"
import { inView } from "motion"
import { useMotionValueEvent, useScroll, useSpring } from "motion/react"

const spring = { stiffness: 115, damping: 19 }

export function PortfolioMotion() {
  const progress = useRef<HTMLDivElement>(null)
  const portrait = useRef<HTMLElement | null>(null)
  const { scrollYProgress } = useScroll()
  const x = useSpring(0, spring)
  const y = useSpring(0, spring)

  useMotionValueEvent(scrollYProgress, "change", value => {
    if (progress.current) progress.current.style.transform = `scaleX(${value})`
  })
  useMotionValueEvent(x, "change", value => portrait.current?.style.setProperty("--x", `${value}px`))
  useMotionValueEvent(y, "change", value => portrait.current?.style.setProperty("--y", `${value}px`))

  useEffect(() => {
    const header = document.querySelector(".masthead")!
    const links = Array.from(header.querySelectorAll<HTMLAnchorElement>(".desktop-nav a"))
    const sections = links.map(link => document.getElementById(link.hash.slice(1))!)
    const marker = header.querySelector<HTMLElement>(".nav-marker")!

    let previous: number | undefined
    function trackSection() {
      if (!links[0].getClientRects().length) return
      const bottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2
      const threshold = Math.max(header.clientHeight + 2, window.innerHeight * 0.3)
      let current = -1
      sections.forEach((section, index) => {
        if (bottom || section.getBoundingClientRect().top <= threshold) current = index
      })
      if (current === previous) return
      previous = current
      links.forEach((link, index) => {
        if (index === current) link.setAttribute("aria-current", "location")
        else link.removeAttribute("aria-current")
      })
      const active = links[current]
      marker.hidden = !active
      if (active) {
        const rect = active.getBoundingClientRect()
        marker.style.width = `${rect.width - 24}px`
        marker.style.transform = `translateX(${rect.left - header.getBoundingClientRect().left + 12}px)`
      }
    }

    function resize() {
      previous = undefined
      trackSection()
    }

    trackSection()
    window.addEventListener("scroll", trackSection, { passive: true })
    window.addEventListener("resize", resize)
    return () => {
      window.removeEventListener("scroll", trackSection)
      window.removeEventListener("resize", resize)
    }
  }, [])

  useEffect(() => {
    const intro = document.querySelector<HTMLElement>(".intro")!
    portrait.current = intro.querySelector(".portrait")
    const pointer = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)")

    function move(event: PointerEvent) {
      if (!pointer.matches || event.pointerType !== "mouse") return
      const rect = intro.getBoundingClientRect()
      x.set(((event.clientX - rect.left) / rect.width - 0.5) * 26)
      y.set(((event.clientY - rect.top) / rect.height - 0.5) * 20)
    }
    function reset() {
      x.set(0)
      y.set(0)
    }

    intro.addEventListener("pointermove", move)
    intro.addEventListener("pointerleave", reset)
    pointer.addEventListener("change", reset)
    const stop = inView("main h2, #logos, footer h2, .columns article, .gallery", element => {
      element.querySelectorAll<SVGGeometryElement>("svg > *").forEach(shape => {
        shape.style.setProperty("--length", String(shape.getTotalLength()))
      })
      element.classList.add("in-view")
    })
    return () => {
      stop()
      intro.removeEventListener("pointermove", move)
      intro.removeEventListener("pointerleave", reset)
      pointer.removeEventListener("change", reset)
    }
  }, [x, y])

  return <div ref={progress} className="reading-progress" aria-hidden />
}
