import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { FloatingContact } from "@/components/floating-contact"
import { LegalDocument } from "@/components/legal-document"
import { absoluteUrl } from "@/lib/site-seo"

export const metadata: Metadata = {
  title: "Politica de confidențialitate",
  description:
    "Structură de politică de confidențialitate pentru Vulcanizare Cafy București. Document pregătit pentru completare înainte de publicare.",
  alternates: {
    canonical: absoluteUrl("/politica-confidentialitate"),
  },
  robots: {
    index: true,
    follow: true,
  },
}

const sections = [
  {
    title: "1. Operatorul de date",
    paragraphs: [
      "[DENUMIRE LEGALĂ OPERATOR]",
      "[ADRESĂ SEDIU SOCIAL]",
      "[CUI / NR. ÎNREGISTRARE]",
      "[EMAIL CONTACT GDPR]",
      "[TELEFON CONTACT GDPR]",
    ],
  },
  {
    title: "2. Categorii de date prelucrate",
    paragraphs: [
      "[LISTĂ CATEGORII DE DATE: identificare, contact, solicitări servicii, date tehnice, comunicări]",
      "[SCOPURI SPECIFICE PENTRU FIECARE CATEGORIE]",
    ],
  },
  {
    title: "3. Temeiul legal al prelucrării",
    paragraphs: [
      "[TEMEIURI LEGALE: contract, interes legitim, consimțământ, obligație legală]",
      "[REFERINȚE GDPR APLICABILE]",
    ],
  },
  {
    title: "4. Durata stocării",
    paragraphs: ["[TERMENE DE RETENȚIE PENTRU FIECARE TIP DE DATE]"],
  },
  {
    title: "5. Destinatari și transferuri",
    paragraphs: [
      "[FURNIZORI / PROCESATORI: hosting, email, analytics, publicitate, reCAPTCHA]",
      "[TRANSFERURI ÎN AFARA UE, DACĂ EXISTĂ]",
    ],
  },
  {
    title: "6. Drepturile persoanelor vizate",
    paragraphs: [
      "[DREPTURI: acces, rectificare, ștergere, restricționare, portabilitate, opoziție, plângere ANSPDCP]",
      "[MODALITATE DE EXERCITARE A DREPTURILOR]",
    ],
  },
]

export default function PrivacyPolicyPage() {
  return (
    <>
      <Header />
      <main id="page-main" className="section-y bg-background">
        <div className="container mx-auto px-4">
          <LegalDocument
            title="Politica de confidențialitate"
            updatedAt="[DATA PUBLICARE]"
            intro="Acest document este un șablon structural pentru politica de confidențialitate. Înlocuiți toate secțiunile marcate cu text de completat înainte de publicarea finală."
            sections={sections}
          />
        </div>
      </main>
      <Footer />
      <FloatingContact />
    </>
  )
}
