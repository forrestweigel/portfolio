"use client"

import { useEffect } from "react"

export function CurrentSection() {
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

  return null
}
