"use client"

import { useRef, useState } from "react"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export function MobileNavigation({ links }: { links: readonly (readonly [string, string])[] }) {
  const [container, setContainer] = useState<HTMLElement | null>(null)
  const navigating = useRef(false)

  return (
    <nav ref={setContainer} aria-label="Main" className="md:hidden">
      <DropdownMenu modal={false}>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon" aria-label="Main menu" className="group [&_svg]:size-5">
            <Menu aria-hidden className="group-data-[state=open]:hidden" />
            <X aria-hidden className="hidden group-data-[state=open]:block" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent
          container={container}
          align="end"
          aria-label="Main navigation"
          className="w-56 motion-reduce:animate-none"
          onCloseAutoFocus={(event) => {
            // Let fragment navigation keep focus at the destination. Escape restores the trigger.
            if (navigating.current) event.preventDefault()
            navigating.current = false
          }}
        >
          {links.map(([label, id]) => (
            <DropdownMenuItem
              key={id}
              asChild
              className="min-h-11 focus-visible:-outline-offset-2"
              onSelect={() => { navigating.current = true }}
            >
              <a href={`#${id}`}>{label}</a>
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </nav>
  )
}
