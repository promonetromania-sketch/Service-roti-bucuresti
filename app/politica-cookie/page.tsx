import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { FloatingContact } from "@/components/floating-contact"
import { LegalDocument } from "@/components/legal-document"
import { absoluteUrl, SITE_NAME } from "@/lib/site-seo"

export const metadata: Metadata = {
  title: "Politica de cookie-uri",
  description:
    "Structură de politică de cookie-uri pentru Vulcanizare Cafy București. Document pregătit pentru completare înainte de publicare.",
  alternates: {
    canonical: absoluteUrl("/politica-cookie"),
  },
  robots: {
    index: true,
    follow: true,
  },
}

const sections = [
  {
    title: "1. Ce sunt cookie-urile",
    paragraphs: ["[DEFINIȚIE GENERALĂ ȘI TIPURI DE COOKIE-URI UTILIZATE PE SITE]"],
  },
  {
    title: "2. Cookie-uri esențiale",
    paragraphs: [
      "[LISTĂ COOKIE-URI STRICT NECESARE PENTRU FUNCȚIONAREA SITE-ULUI]",
      "[DURATĂ / FURNIZOR / SCOP]",
    ],
  },
  {
    title: "3. Cookie-uri analitice",
    paragraphs: [
      "[GOOGLE ANALYTICS — ID PROPRIETATE / DURATĂ / SCOP / TEMEI LEGAL]",
      "[MICROSOFT CLARITY — ID PROIECT / DURATĂ / SCOP / TEMEI LEGAL]",
    ],
  },
  {
    title: "4. Cookie-uri marketing",
    paragraphs: ["[GOOGLE ADS / REMARKETING — DURATĂ / SCOP / TEMEI LEGAL]"],
  },
  {
    title: "5. Cookie-uri de securitate",
    paragraphs: ["[RECAPTCHA / PROTECȚIE FORMULARE — FURNIZOR / SCOP / DURATĂ]"],
  },
  {
    title: "6. Gestionarea preferințelor",
    paragraphs: [
      "[MODALITATE DE ACCEPT / REFUZ / RETRAGERE CONSIMȚĂMÂNT]",
      "[LINK CĂTRE SETĂRI BROWSER ȘI PANOU DE CONSIMȚĂMÂNT]",
    ],
  },
]

export default function CookiePolicyPage() {
  return (
    <>
      <Header />
      <main id="page-main" className="section-y bg-background">
        <div className="container mx-auto px-4">
          <LegalDocument
            title="Politica de cookie-uri"
            updatedAt="[DATA PUBLICARE]"
            intro="Acest document este un șablon structural pentru politica de cookie-uri. Completați toate secțiunile marcate înainte de activarea serviciilor terțe."
            sections={sections}
          />
        </div>
      </main>
      <Footer />
      <FloatingContact />
    </>
  )
}
