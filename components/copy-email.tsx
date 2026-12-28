"use client"

import { useEffect, useState } from "react"
import { Check, Copy } from "lucide-react"
import { Button } from "@/components/ui/button"

export function CopyEmail({ email }: { email: string }) {
  const [message, setMessage] = useState("")

  useEffect(() => {
    if (!message) return
    const timer = setTimeout(() => setMessage(""), 3000)
    return () => clearTimeout(timer)
  }, [message])

  async function copy() {
    try {
      await navigator.clipboard.writeText(email)
      setMessage("Email copied")
    } catch {
      setMessage("Select the address to copy it manually.")
    }
  }

  return (
    <>
      <Button type="button" variant="outline" size="icon" onClick={copy}
        aria-label="Copy email address" title="Copy email address">
        {message === "Email copied" ? <Check aria-hidden /> : <Copy aria-hidden />}
      </Button>
      <span role="status">{message}</span>
    </>
  )
}
