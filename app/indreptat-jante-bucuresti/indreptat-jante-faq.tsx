"use client"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
  {
    question: "Cât durează îndreptarea unei jante în service?",
    answer:
      "În funcție de gravitatea deformării și de tipul jantei (aliaj sau tablă), intervenția poate dura de la aproximativ 30 de minute la câteva ore. După îndreptare, este recomandată echilibrarea roții pentru confort și siguranță la rulare.",
  },
  {
    question: "Orice jantă îndoată mai poate fi reparată?",
    answer:
      "Nu întotdeauna. Crăpături adânce, pierderi repetate de aer la talon sau deformări severe pot face înlocuirea jantei mai sigură decât reparația. În service evaluăm vizual și practic situația și îți explicăm varianta recomandată înainte de lucru.",
  },
  {
    question: "Care este diferența dintre o roată dezechilibrată și o jantă îndoată?",
    answer:
      "Dezechilibrarea ține de distribuția masei roții și se corectează cu plăcuțe de echilibrare. Deformația jantei schimbă geometria cercului de rulare și produce vibrații care nu dispar complet doar cu echilibrarea. De aceea este important diagnosticul corect.",
  },
  {
    question: "Este obligatorie echilibrarea după îndreptarea jantei?",
    answer:
      "Este puternic recomandată. După îndreptare se poate modifica ușor comportamentul dinamic al roții. Echilibrarea ajută la eliminarea vibrațiilor reziduale și protejează anvelopa și direcția pe termen lung.",
  },
  {
    question: "Îndreptați jante din aliaj și din tablă?",
    answer:
      "Da, în funcție de starea jantei și de recomandările practice după inspecție. Aliajul necesită atenție sporită la lovituri puternice, iar tabla poate fi mai tolerantă în anumite scenarii, dar regulile de siguranță rămân aceleași.",
  },
  {
    question: "Pot circula încă cu o jantă ușor îndoată?",
    answer:
      "Este riscant. Chiar și deformări mici pot produce pierderi de aer sau uzură neuniformă și pot masca probleme la direcție. Cel mai sigur este să oprești într-un punct de lucru și să ceri o evaluare rapidă.",
  },
  {
    question: "De ce în București sunt atât de frecvente deformările de jante?",
    answer:
      "Carosabilul cu denivelări, gropi și borduri înalte, combinat cu viteze mai mari pe arterele principale, crește probabilitatea impactului lateral sau frontal la roată. După astfel de momente, verificarea jantei și a presiunilor este recomandată.",
  },
  {
    question: "Vibrațiile dispar întotdeauna după îndreptare?",
    answer:
      "În multe cazuri da, dacă deformarea jantei era cauza principală. Dacă există și alte probleme (anvelopă degradată, rulment, geometrie direcție), poți resimți în continuare simptome. În această situație diagnosticul trebuie continuat.",
  },
  {
    question: "Trebuie programare pentru îndreptat jante?",
    answer:
      "Poți veni direct la locațiile noastre din Sector 2, Sector 3 și Sector 5. În perioade aglomerate, un telefon rapid ajută la planificare și reduce timpul de așteptare.",
  },
  {
    question: "Pot apărea vibrații după schimbul de anvelope chiar dacă janta este bună?",
    answer:
      "Da. Schimbul de sezon sau montajul pot scoate în evidență o problemă care exista deja subtil sau poate fi nevoie de echilibrare și verificare presiuni. Dacă simptomul persistă, merită verificată și janta.",
  },
  {
    question: "Ce înseamnă pierderea lentă de aer și cum se leagă de jantă?",
    answer:
      "Pierderea lentă poate apărea la imperfectarea zonei de etanșare între anvelopă și jantă (în special după impacturi). Uneori problema este la valvă sau la porțiuni microscopice ale talonului. Este utilă verificarea în condiții controlate.",
  },
  {
    question: "Când este necesară înlocuirea jantei în loc de îndreptare?",
    answer:
      "La fisuri vizibile, deformări severe care afectează stabilitatea, istoric de reparații repetate sau recomandări tehnice care indică risc crescut la rulare. Îți prezentăm clar motivele și alternativele.",
  },
]

export function IndreptatJanteFaq() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  }

  return (
    <section className="relative border-y border-border/70 bg-gradient-to-b from-muted/40 via-muted/20 to-background py-10 lg:py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <div className="mx-auto w-full max-w-5xl px-4 sm:px-6 lg:max-w-6xl lg:px-8 xl:max-w-7xl xl:px-10">
        <div className="mx-auto mb-8 max-w-3xl text-center lg:mb-10 xl:max-w-4xl">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-primary sm:text-sm">
            FAQ îndreptat jante
          </p>
          <h2 className="font-montserrat mb-2 text-balance text-2xl font-bold tracking-tight text-foreground sm:text-[1.65rem] lg:text-3xl">
            Întrebări frecvente despre îndreptarea jantelor
          </h2>
          <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
            Răspunsuri orientative pentru situații uzuale din traficul din București și pentru întreținerea roților.
          </p>
        </div>

        <div className="mx-auto max-w-5xl lg:max-w-6xl">
          <Accordion type="single" collapsible className="grid grid-cols-1 gap-3 lg:grid-cols-2 lg:gap-x-8 lg:gap-y-3">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={faq.question}
                value={`ij-${index}`}
                className="overflow-hidden rounded-xl border border-border/70 bg-card/90 px-3 shadow-sm ring-1 ring-black/[0.03] sm:px-4"
              >
                <AccordionTrigger className="py-3.5 text-left text-[15px] font-semibold text-card-foreground hover:text-primary hover:no-underline sm:py-4 [&[data-state=open]]:text-primary">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="pb-4 text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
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
