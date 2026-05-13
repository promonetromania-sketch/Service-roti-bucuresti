"use client"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
  {
    question: "Când trebuie echilibrate roțile?",
    answer:
      "Este recomandată echilibrarea după montaj sau demontaj de anvelope, când observi vibrații în volan sau la caroserie la anumite viteze, când ai uzură neuniformă sau după intervenții la roată (inclusiv după îndreptarea jantei, acolo unde este cazul). În practică, mulți șoferi programează echilibrarea la schimbul de sezon sau după ce au lovit o groapă și simt schimbări la rulare.",
  },
  {
    question: "De ce vibrează volanul la viteză?",
    answer:
      "Un motiv frecvent este dezechilibrul roților: masa nu este distribuită uniform în montajul curent, iar la viteze mai mari apar oscilații care se transmit spre volan. Pot contribui și alte cauze (anvelopă degradată, rulment, geometrie direcție sau suspensie). De aceea este util un diagnostic corect: echilibrarea rezolvă problema atunci când dezechilibrul este cauza principală.",
  },
  {
    question: "Se echilibrează roțile după fiecare schimb de anvelope?",
    answer:
      "După fiecare montaj/demontaj este recomandată verificarea și, de regulă, echilibrarea — pentru că poziția anvelopei pe jantă și distribuția maselor pot fi modificate. În unele situații vei simți imediat nevoia, în altele simptomele apar treptat. În biroul de lucru îți explicăm clar ce observăm după testarea ansamblului.",
  },
  {
    question: "Cât durează echilibrarea roților?",
    answer:
      "În multe cazuri durează relativ puțin pe roată, dar timpul total depinde de numărul de roți, de situația plăcuțelor existente și de eventuale verificări complementare. În zile aglomerate, un apel scurt pentru orientare poate reduce timpul de așteptare.",
  },
  {
    question: "Care este diferența dintre echilibrare și geometrie?",
    answer:
      "Echilibrarea corectează distribuția maselor rotirii roții în montajul curent (plăcuțe și proces pe aparat). Geometria direcției reglează unghiurile roților față de sol și axa mașinii și este un domeniu diferit de întreținere. Ambele pot influența stabilitatea, dar nu se înlocuiesc reciproc.",
  },
  {
    question: "Echilibrarea rezolvă vibrațiile?",
    answer:
      "Da, atunci când dezechilibrul este sursa principală a simptomului. Dacă vibrația persistă după echilibrare corectă, diagnosticul continuă: poate fi nevoie să investigăm janta (de exemplu deformări), anvelopa, rulmentul sau alte elemente. În București, unde drumul solicită frecvent roțile, este comun să combinăm verificări pentru un tablou clar.",
  },
  {
    question: "Oferiți echilibrat roți în Sector 2?",
    answer:
      "Da. Ai puncte de lucru cu acces facil din zone precum Pantelimon, Colentina și Doamna Ghica (Sector 2), plus Dudești Pantelimon și Republica (Sector 3). Pentru orientare rapidă către cea mai potrivită locație, folosește pagina de contact cu lista locațiilor.",
  },
  {
    question: "Oferiți echilibrat roți în Sector 5?",
    answer:
      "Da, inclusiv pentru Rahova, Sebastian și zone adiacente precum Strada Triunghiului. Pentru detalii despre program și drum, poți suna sau consulta secțiunea de locații din contact.",
  },
  {
    question: "Este necesară echilibrarea după îndreptarea jantelor?",
    answer:
      "Este puternic recomandată. După intervenții care modifică geometria jantei sau comportamentul dinamic al roții, echilibrarea ajută la reducerea vibrațiilor reziduale și la protejarea anvelopei și direcției pe termen lung. Pentru context despre îndreptare, vezi pagina dedicată îndreptării jantelor.",
  },
  {
    question: "Pot merge cu roți dezechilibrate?",
    answer:
      "Poți circula pe distanțe scurte, dar nu este recomandat să ignori simptomele pe termen lung: crește uzura anvelopei, poți solicita direcția și rulmenții și pierzi confort și predictibilitate la frânări sau viraje. Cel mai practic este să rezolvi cauza după ce ai observat-o.",
  },
  {
    question: "Echilibrarea protejează anvelopele?",
    answer:
      "Ajută la rulare mai uniformă și reduce solicitările repetitive care pot accelera uzura neuniformă atunci când dezechilibrul este problema dominantă. Nu înlocuiește presiunile corecte și nici verificările de uzură, dar este o piesă importantă din întreținerea corectă a roții.",
  },
  {
    question: "Ce este dezechilibrul dinamic?",
    answer:
      "Este neuniformitatea masei în ansamblul care se rotește la viteze rutiere — diferită față de o simplă „nedeterminare statică”. În service se lucrează tipic cu proces care ia în calcul comportamentul la rotire, astfel încât să reduci vibrațiile resimțite în mers.",
  },
]

export function EchilibratRotiFaq() {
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
            Întrebări frecvente
          </p>
          <h2 className="font-montserrat mb-2 text-balance text-2xl font-bold tracking-tight text-foreground sm:text-[1.65rem] lg:text-3xl">
            Echilibrare roți București — ce trebuie să știi
          </h2>
          <p className="text-sm leading-relaxed text-muted-foreground sm:text-[15px] lg:text-base">
            Răspunsuri practice pentru vibrații în volan, schimb de anvelope și întreținerea roților în trafic urban.
          </p>
        </div>

        <div className="mx-auto max-w-5xl lg:max-w-6xl">
          <Accordion type="single" collapsible className="grid grid-cols-1 gap-3 lg:grid-cols-2 lg:gap-x-8 lg:gap-y-3">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={faq.question}
                value={`er-${index}`}
                className="overflow-hidden rounded-xl border border-border/70 bg-card/95 px-3 shadow-sm ring-1 ring-black/[0.03] transition-shadow duration-300 hover:shadow-md sm:px-4"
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
