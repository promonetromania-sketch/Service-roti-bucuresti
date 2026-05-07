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
    <section className="py-16 lg:py-24 bg-secondary text-secondary-foreground">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 lg:mb-16">
          <p className="text-primary font-semibold mb-3">De Ce Noi</p>
          <h2 className="font-montserrat font-bold text-3xl lg:text-4xl mb-4 text-balance">
            Motivele pentru Care Ne Aleg Clienții
          </h2>
          <p className="text-secondary-foreground/70 text-lg">
            Suntem dedicați excelenței și satisfacției clienților noștri. 
            Iată de ce suntem alegerea numărul 1 în București.
          </p>
        </div>

        {/* Reasons Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason) => (
            <div key={reason.title} className="flex items-start gap-4 group">
              <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center shrink-0 group-hover:bg-primary transition-colors duration-300">
                <reason.icon className="h-7 w-7 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
              </div>
              <div>
                <h3 className="font-montserrat font-semibold text-lg mb-2">
                  {reason.title}
                </h3>
                <p className="text-secondary-foreground/70 text-sm leading-relaxed">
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
