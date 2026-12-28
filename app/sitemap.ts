import type { MetadataRoute } from "next"
import { indexable, origin } from "./site"

export default function sitemap(): MetadataRoute.Sitemap {
  return indexable ? [{ url: `${origin}/` }] : []
}
