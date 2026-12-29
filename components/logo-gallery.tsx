"use client"

import Image from "next/image"
import { useLayoutEffect, useRef, useState } from "react"
import { ViewerDialog } from "./viewer-dialog"
import { DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog"

type Logo = { name: string; image: string; featured?: boolean }

function LogoPreview({ name, image, featured }: Logo) {
  const tile = useRef<HTMLButtonElement>(null)
  const [panel, setPanel] = useState<HTMLDivElement | null>(null)

  // The button reserves the grid slot. Only its original image leaves the grid.
  useLayoutEffect(() => {
    const button = tile.current
    const logo = button?.querySelector("img")
    if (!panel || !button || !logo) return

    const measure = () => {
      const origin = button.getBoundingClientRect()
      const target = panel.getBoundingClientRect()
      const x = origin.left - target.left + (origin.width - target.width) / 2
      const y = origin.top - target.top + (origin.height - target.height) / 2
      button.style.setProperty("--from-tile", `translate(${x}px, ${y}px) scale(${origin.width / target.width})`)
    }

    measure()
    // Establish the tile position before transitioning the fixed image to center.
    logo.style.transition = "none"
    logo.style.transform = "var(--from-tile)"
    logo.getBoundingClientRect()
    logo.style.removeProperty("transition")
    logo.style.removeProperty("transform")
    window.addEventListener("resize", measure)
    window.addEventListener("scroll", measure)
    return () => {
      window.removeEventListener("resize", measure)
      window.removeEventListener("scroll", measure)
    }
  }, [panel])

  return (
    <ViewerDialog id={`logo:${name}`}>
      <DialogTrigger ref={tile} data-featured={featured} data-expanded={panel ? "" : undefined} aria-label={`Enlarge ${name} logo`}>
        <Image
          src={image}
          alt={`${name} logo`}
          width={featured ? 340 : 166}
          height={featured ? 340 : 166}
          sizes="min(92vw, 100dvh - 112px, 768px)"
        />
      </DialogTrigger>
      <DialogContent ref={setPanel} variant="viewer" className="logo-preview" aria-describedby={undefined}>
        <DialogTitle className="sr-only">{name} logo</DialogTitle>
      </DialogContent>
    </ViewerDialog>
  )
}

export function LogoGallery({ logos }: { logos: Logo[] }) {
  return (
    <div className="gallery">
      {logos.map(logo => <LogoPreview key={logo.name} {...logo} />)}
    </div>
  )
}
