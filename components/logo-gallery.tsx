"use client"

import Image from "next/image"
import { useRef, useState, type CSSProperties } from "react"
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog"

type Logo = { name: string; image: string }

function LogoPreview({ name, image }: Logo) {
  const thumbnail = useRef<HTMLImageElement>(null)
  const [origin, setOrigin] = useState<CSSProperties>()

  function measureOrigin(open: boolean) {
    const img = thumbnail.current
    if (!open || !img) return

    const rect = img.getBoundingClientRect()
    setOrigin({
      "--tile-x": `${rect.left + rect.width / 2}px`,
      "--tile-y": `${rect.top + rect.height / 2}px`,
      // Show the cached thumbnail immediately while the larger image loads.
      backgroundImage: `url("${img.currentSrc}")`,
    } as CSSProperties)
  }

  return (
    <Dialog onOpenChange={measureOrigin}>
      <DialogTrigger aria-label={`Enlarge ${name} logo`}>
        <Image
          ref={thumbnail}
          src={image}
          alt={`${name} logo`}
          width={120}
          height={120}
          sizes="(max-width: 700px) min(120px, calc((89vw - 30px) / 4)), min(120px, calc((89vw - 96px) / 7))"
        />
      </DialogTrigger>
      <DialogContent
        className="logo-preview"
        aria-describedby={undefined}
        ref={panel => {
          if (panel && thumbnail.current) {
            // Layout widths exclude the transform applied during the opening animation.
            const scale = thumbnail.current.offsetWidth / panel.offsetWidth
            panel.style.setProperty("--tile-scale", String(scale))
          }
        }}
      >
        <DialogTitle className="sr-only">{name} logo</DialogTitle>
        <div className="logo-art" style={origin}>
          <Image src={image} alt={`${name} logo`} fill sizes="min(88vw, 74dvh, 640px)" loading="eager" />
        </div>
      </DialogContent>
    </Dialog>
  )
}

export function LogoGallery({ logos }: { logos: Logo[] }) {
  return (
    <div className="gallery">
      {logos.map(logo => <LogoPreview key={logo.name} {...logo} />)}
    </div>
  )
}
