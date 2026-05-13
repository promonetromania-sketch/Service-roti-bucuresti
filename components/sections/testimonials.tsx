import { Card, CardContent } from "@/components/ui/card"
import { Star } from "lucide-react"

const testimonials = [
  {
    name: "Alexandru Popescu",
    location: "Sector 2",
    rating: 5,
    text: "Servicii excelente! Am schimbat anvelopele în mai puțin de 20 de minute. Echipa este profesionistă și prietenoasă.",
  },
  {
    name: "Maria Ionescu",
    location: "Sector 5",
    rating: 5,
    text: "Hotel anvelope de 3 ani — totul mereu în regulă, identificare rapidă și spațiu curat.",
  },
  {
    name: "Andrei Dumitrescu",
    location: "Sector 2",
    rating: 5,
    text: "Pană pe drum — intervenție rapidă, preț corect și vulcanizare impecabilă.",
  },
  {
    name: "Elena Georgescu",
    location: "Sector 5",
    rating: 5,
    text: "Cel mai bun service din zonă pentru roți și presiuni. Revin de ani de zile.",
  },
]

export function Testimonials() {
  return (
    <section className="section-y border-t border-border/40 bg-white">
      <div className="container mx-auto px-4">
        <div className="mx-auto mb-7 max-w-2xl text-center lg:mb-9 lg:max-w-3xl">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-primary sm:text-sm">
            Recenzii & încredere
          </p>
          <h2 className="font-montserrat mb-2 text-balance text-2xl font-bold tracking-tight text-foreground sm:text-[1.75rem] lg:text-3xl">
            Clienți din București
          </h2>
          <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
            Experiențe reale de la șoferi din Sector 2, Sector 3 și Sector 5 — viteză, claritate, profesionalism.
          </p>
        </div>

        <div className="mx-auto grid max-w-5xl gap-4 md:grid-cols-2 md:gap-5">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="group overflow-hidden border-border/65 bg-zinc-50/60 shadow-sm ring-1 ring-black/[0.03] transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-px hover:border-primary/20 hover:shadow-[0_14px_36px_-22px_rgba(0,0,0,0.28)]"
            >
              <CardContent className="relative p-4 sm:p-5">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-0.5">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="size-[17px] fill-amber-400 text-amber-400 drop-shadow-[0_1px_2px_rgba(0,0,0,0.08)]"
                      />
                    ))}
                  </div>
                  <span className="rounded-full border border-border/80 bg-white/80 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-muted-foreground shadow-sm backdrop-blur-sm">
                    Evaluare locală
                  </span>
                </div>

                <p className="relative z-10 text-[13px] leading-relaxed text-foreground/85 sm:text-[14px]">
                  &ldquo;{testimonial.text}&rdquo;
                </p>

                <div className="mt-4 flex items-center gap-3 border-t border-border/50 pt-4">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-zinc-800 to-zinc-950 text-sm font-semibold text-white shadow-inner ring-2 ring-white">
                    {testimonial.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate font-semibold leading-tight text-card-foreground">{testimonial.name}</p>
                    <p className="text-[12px] text-muted-foreground">{testimonial.location} · București</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
