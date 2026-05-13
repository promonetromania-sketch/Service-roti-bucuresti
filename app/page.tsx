import type { Metadata } from "next"
import { HOME_HERO_IMAGE } from "@/lib/locations-data"
import { absoluteUrl } from "@/lib/site-seo"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { FloatingContact } from "@/components/floating-contact"
import { Hero } from "@/components/sections/hero"
import { Services } from "@/components/sections/services"
import { Locations } from "@/components/sections/locations"
import { WhyUs } from "@/components/sections/why-us"
import { Testimonials } from "@/components/sections/testimonials"
import { FAQ } from "@/components/sections/faq"
import { CTA } from "@/components/sections/cta"
import { TireBrandsStrip } from "@/components/sections/tire-brands-strip"

export const metadata: Metadata = {
  title: "Vulcanizare București Sector 2, Sector 3 și Sector 5",
  description:
    "Vulcanizare București, schimb anvelope, hotel anvelope și reparații pană în Sector 2, Sector 3 și Sector 5. 4 locații aproape de tine, deschise zilnic.",
  alternates: {
    canonical: absoluteUrl("/"),
  },
  openGraph: {
    title: "Vulcanizare București Sector 2, Sector 3 și Sector 5",
    description: "Servicii rapide de vulcanizare și anvelope în București, cu 4 locații în apropiere.",
    url: absoluteUrl("/"),
    images: [
      {
        url: HOME_HERO_IMAGE,
        width: 1200,
        height: 630,
        alt: "Vulcanizare Cafy București",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Vulcanizare București Sector 2, Sector 3 și Sector 5",
    description: "Sună acum pentru programare rapidă la vulcanizare în București.",
    images: [HOME_HERO_IMAGE],
  },
}

export default function HomePage() {
  return (
    <>
      <Header />
      <main id="page-main">
        <Hero />
        <Services />
        <Locations />
        <WhyUs />
        <Testimonials />
        <TireBrandsStrip />
        <FAQ />
        <CTA />
      </main>
      <Footer />
      <FloatingContact />
    </>
  )
}
