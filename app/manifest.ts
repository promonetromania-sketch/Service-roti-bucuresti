import type { MetadataRoute } from "next"
import { SITE_ICON_PATH, SITE_NAME, SITE_URL } from "@/lib/site-seo"

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_NAME,
    short_name: "Vulcanizare Cafy",
    description:
      "Vulcanizare, schimb anvelope, hotel anvelope, îndreptare jante, echilibrare roți și reparații pană în București.",
    start_url: "/",
    scope: "/",
    id: SITE_URL,
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#dc2626",
    lang: "ro",
    icons: [
      {
        src: SITE_ICON_PATH,
        type: "image/svg+xml",
        sizes: "any",
        purpose: "any",
      },
      {
        src: SITE_ICON_PATH,
        type: "image/svg+xml",
        sizes: "any",
        purpose: "maskable",
      },
    ],
  }
}
