import { Shield, Clock, Award, Users, Wrench, ThumbsUp } from "lucide-react"

const reasons = [
  {
    icon: Clock,
    title: "Servicii Rapide",
    description: "Majoritatea serviciilor finalizate în mai puțin de 30 de minute.",
  },
  {
    icon: Shield,
    title: "Garanție Lucrări",
    description: "Oferim garanție pentru toate serviciile efectuate.",
  },
  {
    icon: Award,
    title: "15+ Ani Experiență",
    description: "Echipă cu peste 15 ani de experiență în domeniu.",
  },
  {
    icon: Users,
    title: "50.000+ Clienți",
    description: "Peste 50.000 de clienți mulțumiți de-a lungul anilor.",
  },
  {
    icon: Wrench,
    title: "Echipamente Moderne",
    description: "Utilizăm echipamente și tehnologii de ultimă generație.",
  },
  {
    icon: ThumbsUp,
    title: "Prețuri Corecte",
    description: "Tarife transparente și competitive, fără costuri ascunse.",
  },
]

export function WhyUs() {
  return (
    <section className="section-y relative overflow-hidden border-t border-white/10 bg-gradient-to-b from-zinc-950 via-zinc-950 to-zinc-900 text-secondary-foreground">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_85%_55%_at_50%_-10%,rgba(220,38,38,0.14),transparent_55%)]"
        aria-hidden
      />
      <div className="container relative mx-auto px-4">
        <div className="mx-auto mb-7 max-w-2xl text-center lg:mb-9 lg:max-w-3xl">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-primary sm:text-sm">
            De ce noi
          </p>
          <h2 className="font-montserrat mb-2 text-balance text-2xl font-bold tracking-tight text-white sm:text-[1.75rem] lg:text-3xl">
            Încrederea vine din execuție
          </h2>
          <p className="text-sm leading-relaxed text-white/68 sm:text-base">
            Excelență operațională, timp scurt în service și transparență la tarife — în fiecare zi, în toate locațiile.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 sm:gap-x-6 sm:gap-y-6 lg:grid-cols-3 lg:gap-7">
          {reasons.map((reason) => (
            <div
              key={reason.title}
              className="group flex items-start gap-3 rounded-xl border border-white/[0.07] bg-white/[0.03] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-[2px] transition-[border-color,background-color] duration-300 hover:border-primary/25 hover:bg-white/[0.05] sm:gap-4 sm:p-4"
            >
              <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/12 ring-1 ring-primary/20 transition-[background-color,ring-color] duration-300 group-hover:bg-primary group-hover:ring-primary/40">
                <reason.icon className="size-[22px] text-primary transition-colors duration-300 group-hover:text-primary-foreground" />
              </div>
              <div className="min-w-0">
                <h3 className="font-montserrat text-[15px] font-semibold leading-snug text-white sm:text-base">
                  {reason.title}
                </h3>
                <p className="mt-1 text-[13px] leading-relaxed text-white/65 sm:text-sm">
                  {reason.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
