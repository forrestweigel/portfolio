"use client"

import Image from "next/image"
import { useRef, useState } from "react"
import { ViewerDialog } from "./viewer-dialog"
import { DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog"

type Logo = { name: string; image: string; featured?: boolean }

// Mounted with the dialog so every opening waits for its own full-size image.
function LogoArtwork({ name, image }: Logo) {
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading")

  if (status === "error") {
    return <p role="alert" className="m-auto text-white">Couldn’t load the larger logo.</p>
  }

  return (
    <div className="logo-art" data-status={status}>
      <Image
        src={image}
        alt={`${name} logo`}
        fill
        sizes="min(88vw, 74dvh, 640px)"
        loading="eager"
        fetchPriority="high"
        onLoad={() => setStatus("ready")}
        onError={() => setStatus("error")}
      />
    </div>
  )
}

function LogoPreview({ name, image, featured }: Logo) {
  const thumbnail = useRef<HTMLImageElement>(null)

  function measureOrigin(panel: HTMLDivElement | null) {
    const img = thumbnail.current
    if (!panel || !img) return
    const rect = img.getBoundingClientRect()
    panel.style.setProperty("--tile-x", `${rect.left + rect.width / 2}px`)
    panel.style.setProperty("--tile-y", `${rect.top + rect.height / 2}px`)
    panel.style.setProperty("--thumbnail", `url("${img.currentSrc}")`)
    panel.style.setProperty("--tile-scale", String(img.offsetWidth / panel.offsetWidth))
  }

  return (
    <ViewerDialog id={`logo:${name}`}>
      <DialogTrigger data-featured={featured} aria-label={`Enlarge ${name} logo`}>
        <Image
          ref={thumbnail}
          src={image}
          alt={`${name} logo`}
          width={featured ? 340 : 166}
          height={featured ? 340 : 166}
          sizes={featured
            ? "(max-width: 760px) 44vw, (max-width: 1260px) 18vw, 216px"
            : "(max-width: 760px) 22vw, (max-width: 1260px) 9vw, 103px"}
        />
      </DialogTrigger>
      <DialogContent
        variant="viewer"
        className="logo-preview"
        aria-describedby={undefined}
        ref={measureOrigin}
      >
        <DialogTitle className="sr-only">{name} logo</DialogTitle>
        <LogoArtwork name={name} image={image} />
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
