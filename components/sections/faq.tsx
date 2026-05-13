"use client"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { FAQSchema } from "@/components/schema-org"
import { SERVICE_FAQS } from "@/lib/service-faqs"

export function FAQ({ variant = "twoColumnDesktop" }: { variant?: "default" | "twoColumnDesktop" }) {
  const twoCol = variant === "twoColumnDesktop"

  return (
    <section className="section-y border-t border-border/40 bg-zinc-100/95">
      <FAQSchema faqs={SERVICE_FAQS} />
      <div className="container mx-auto px-4">
        <div className="mx-auto mb-7 max-w-2xl text-center lg:mb-9 lg:max-w-3xl">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-primary sm:text-sm">
            Întrebări frecvente
          </p>
          <h2 className="font-montserrat mb-2 text-balance text-2xl font-bold tracking-tight text-foreground sm:text-[1.75rem] lg:text-3xl">
            Răspunsuri rapide
          </h2>
          <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
            Găsește rapid informații despre programări, locații și servicii.
          </p>
        </div>

        <div className={twoCol ? "mx-auto max-w-6xl" : "mx-auto max-w-2xl"}>
          <Accordion
            type="single"
            collapsible
            className={
              twoCol
                ? "grid grid-cols-1 gap-3 lg:grid-cols-2 lg:gap-x-8 lg:gap-y-3"
                : "space-y-3"
            }
          >
            {SERVICE_FAQS.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="rounded-xl border border-border/70 bg-card/85 shadow-[0_1px_0_rgba(0,0,0,0.04)] backdrop-blur-[2px] transition-shadow duration-300 hover:border-primary/25 hover:shadow-md [&[data-state=open]]:border-primary/30 [&[data-state=open]]:shadow-[0_8px_30px_-12px_rgba(0,0,0,0.18)]"
              >
                <AccordionTrigger className="px-3 py-3.5 text-left text-[15px] font-semibold text-card-foreground hover:no-underline sm:px-4 sm:py-4">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="px-3 pb-3 text-[13px] leading-relaxed text-muted-foreground sm:px-4 sm:pb-4 sm:text-sm">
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
