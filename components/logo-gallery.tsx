"use client"

import Image from "next/image"
import { useState } from "react"
import { ViewerDialog } from "./viewer-dialog"
import { DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog"

type Logo = { name: string; image: string }

function LogoArtwork({ name, image }: Logo) {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return <p role="alert" className="m-auto text-white">Couldn’t load the larger logo.</p>
  }

  return (
    <div className="logo-art">
      <Image
        src={image}
        alt={`${name} logo`}
        fill
        sizes="min(88vw, 74dvh, 640px)"
        loading="eager"
        fetchPriority="high"
        onError={() => setFailed(true)}
      />
    </div>
  )
}

function LogoPreview({ name, image }: Logo) {
  return (
    <ViewerDialog id={`logo:${name}`}>
      <DialogTrigger aria-label={`Enlarge ${name} logo`}>
        <Image
          src={image}
          alt={`${name} logo`}
          width={120}
          height={120}
          sizes="(max-width: 700px) min(120px, calc((89vw - 30px) / 4)), min(120px, calc((89vw - 96px) / 7))"
        />
      </DialogTrigger>
      <DialogContent
        variant="viewer"
        className="logo-preview"
        overlayClassName="!animate-none"
        aria-describedby={undefined}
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
