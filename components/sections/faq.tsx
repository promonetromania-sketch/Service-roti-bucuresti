"use client"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { FAQSchema } from "@/components/schema-org"

const faqs = [
  {
    question: "Cât durează un schimb de anvelope?",
    answer: "Un schimb complet de anvelope durează în medie 20-30 de minute, în funcție de tipul vehiculului și serviciile suplimentare solicitate (echilibrare, verificare presiune, etc.).",
  },
  {
    question: "Ce include serviciul de hotel anvelope?",
    answer: "Serviciul de hotel anvelope include depozitarea în condiții optime (temperatură și umiditate controlate), etichetare și identificare rapidă, verificarea stării anvelopelor la primire și predare, și notificare când este timpul să le schimbați.",
  },
  {
    question: "Aveți servicii pentru toate tipurile de vehicule?",
    answer: "Da, oferim servicii pentru toate tipurile de vehicule: autoturisme, SUV-uri, utilitare, camionete și microbuze. Echipamentele noastre moderne ne permit să lucrăm cu anvelope de toate dimensiunile.",
  },
  {
    question: "Trebuie să fac programare în prealabil?",
    answer: "Programarea nu este obligatorie, dar o recomandăm pentru a reduce timpul de așteptare. Puteți suna la oricare dintre locațiile noastre sau puteți veni direct - vă vom servi în ordinea sosirii.",
  },
  {
    question: "Oferiți garanție pentru serviciile efectuate?",
    answer: "Da, oferim garanție pentru toate serviciile efectuate. Garanția acoperă defecțiunile rezultate din manoperă și variază în funcție de tipul serviciului. Detaliile complete le primiți la finalizarea lucrării.",
  },
  {
    question: "Care sunt metodele de plată acceptate?",
    answer: "Acceptăm plata în numerar, cu cardul (Visa, Mastercard) și transfer bancar. Pentru clienții business, oferim și posibilitatea plății cu factură fiscală.",
  },
]

export function FAQ() {
  return (
    <section className="py-16 lg:py-24 bg-muted">
      <FAQSchema />
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 lg:mb-16">
          <p className="text-primary font-semibold mb-3">Întrebări Frecvente</p>
          <h2 className="font-montserrat font-bold text-3xl lg:text-4xl text-foreground mb-4 text-balance">
            Răspunsuri la Întrebările Tale
          </h2>
          <p className="text-muted-foreground text-lg">
            Găsește răspunsuri la cele mai frecvente întrebări despre serviciile noastre.
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem 
                key={index} 
                value={`item-${index}`}
                className="bg-card rounded-lg px-6 border border-border"
              >
                <AccordionTrigger className="text-left font-semibold text-card-foreground hover:text-primary py-5">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-5 leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
