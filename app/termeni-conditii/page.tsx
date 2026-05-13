import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { FloatingContact } from "@/components/floating-contact"
import { LegalDocument } from "@/components/legal-document"
import { absoluteUrl, SITE_NAME } from "@/lib/site-seo"

export const metadata: Metadata = {
  title: "Termeni și condiții",
  description:
    "Structură de termeni și condiții pentru Vulcanizare Cafy București. Document pregătit pentru completare înainte de publicare.",
  alternates: {
    canonical: absoluteUrl("/termeni-conditii"),
  },
  robots: {
    index: true,
    follow: true,
  },
}

const sections = [
  {
    title: "1. Informații generale",
    paragraphs: [
      "[DENUMIRE LEGALĂ OPERATOR]",
      "[ADRESĂ SEDIU SOCIAL]",
      "[DATE DE ÎNREGISTRARE]",
      "[DOMENIU / WEBSITE]",
    ],
  },
  {
    title: "2. Obiectul serviciilor",
    paragraphs: [
      "[DESCRIERE SERVICII: vulcanizare, schimb anvelope, hotel anvelope, reparații pană, îndreptare jante, echilibrare roți]",
      "[LIMITE DE RĂSPUNDERE PENTRU INFORMAȚIILE DE PE SITE]",
    ],
  },
  {
    title: "3. Programări și comunicare",
    paragraphs: [
      "[MODALITĂȚI DE CONTACT ȘI PROGRAMARE]",
      "[TERMENI PENTRU ANULĂRI / ÎNTÂRZIERI / NEAPARIȚII]",
    ],
  },
  {
    title: "4. Prețuri și plată",
    paragraphs: ["[MODALITĂȚI DE PLATĂ]", "[POLITICA DE PREȚURI / OFERTE / DEVIZE]"],
  },
  {
    title: "5. Garanții și limitări",
    paragraphs: [
      "[GARANȚII PENTRU LUCRĂRI / PIESE]",
      "[EXCLUDERI DE RĂSPUNDERE APLICABILE]",
    ],
  },
  {
    title: "6. Proprietate intelectuală",
    paragraphs: ["[DREPTURI ASUPRA CONȚINUTULUI SITE-ULUI / MĂRCI / MATERIALE]"],
  },
  {
    title: "7. Lege aplicabilă",
    paragraphs: ["[LEGEA APLICABILĂ]", "[INSTANȚA COMPETENTĂ]"],
  },
]

export default function TermsPage() {
  return (
    <>
      <Header />
      <main id="page-main" className="section-y bg-background">
        <div className="container mx-auto px-4">
          <LegalDocument
            title="Termeni și condiții"
            updatedAt="[DATA PUBLICARE]"
            intro="Acest document este un șablon structural pentru termenii și condițiile de utilizare. Completați toate secțiunile marcate înainte de publicarea finală."
            sections={sections}
          />
        </div>
      </main>
      <Footer />
      <FloatingContact />
    </>
  )
}
