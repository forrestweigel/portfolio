"use client"

import { useEffect, useRef, useState, type ReactNode } from "react"
import { Dialog } from "@/components/ui/dialog"

export function ViewerDialog({ id, children }: { id: string; children: ReactNode }) {
  const [open, setOpen] = useState(false)

  const returnPosition = useRef<number | null>(null)

  useEffect(() => {
    function syncViewer() {
      const active = window.history.state?.portfolioViewer === id
      setOpen(active)
      if (active) {
        returnPosition.current = window.history.state.scrollY
      } else if (returnPosition.current !== null) {
        // Restore the card position after the browser resolves the section anchor.
        const y = returnPosition.current
        returnPosition.current = null
        requestAnimationFrame(() => window.scrollTo({ top: y, behavior: "instant" }))
      }
    }

    syncViewer()
    window.addEventListener("popstate", syncViewer)
    return () => window.removeEventListener("popstate", syncViewer)
  }, [id])

  function changeViewer(next: boolean) {
    // Keep the section URL and scroll position while Back dismisses the viewer.
    if (next) {
      returnPosition.current = window.scrollY
      window.history.pushState({ portfolioViewer: id, scrollY: window.scrollY }, "")
      setOpen(true)
    } else if (window.history.state?.portfolioViewer === id) {
      window.history.back()
    } else {
      setOpen(false)
    }
  }

  return <Dialog open={open} onOpenChange={changeViewer}>{children}</Dialog>
}
