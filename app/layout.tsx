import type { Metadata } from "next"
import { indexable, origin } from "./site"
import "@fontsource-variable/geist-mono"
import "./globals.css"

const title = "Forrest Weigel Portfolio"
const description = "Forrest Weigel leads software delivery, mentors engineers, and designs interfaces for complex data. Explore his architecture, UX, and engineering work."

export const metadata: Metadata = {
  metadataBase: new URL(origin),
  title,
  description,
  alternates: { canonical: "/" },
  robots: { index: indexable, follow: indexable },
  openGraph: {
    type: "website",
    url: origin,
    title,
    description,
    images: [{ url: "/headshot.jpg", alt: "Portrait of Forrest Weigel" }],
  },
  twitter: { card: "summary", title, description, images: ["/headshot.jpg"] },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en" data-scroll-behavior="smooth"><body>{children}</body></html>
}
