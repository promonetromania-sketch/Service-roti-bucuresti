import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

const services = [
  {
    image: "/images/vulcanizare-service.jpg",
    title: "Vulcanizare Auto",
    description: "Servicii complete de vulcanizare pentru toate tipurile de anvelope. Echipamente moderne și tehnicieni experimentați.",
    href: "/vulcanizare-auto",
    features: ["Vulcanizare la cald", "Vulcanizare la rece", "Reparații profesionale"],
  },
  {
    image: "/images/echilibrare-roti.jpg",
    title: "Schimb Anvelope",
    description: "Schimb rapid de anvelope sezoniere. Montare, demontare și echilibrare roți cu echipamente de ultimă generație.",
    href: "/schimb-anvelope",
    features: ["Montare & Demontare", "Echilibrare roți", "Verificare presiune"],
  },
  {
    image: "/images/hotel-anvelope.jpg",
    title: "Hotel Anvelope",
    description: "Depozitare sigură pentru anvelopele tale sezoniere. Condiții optime de stocare și identificare rapidă.",
    href: "/hotel-anvelope",
    features: ["Depozitare securizată", "Condiții optime", "Prețuri accesibile"],
  },
  {
    image: "/images/reparatie-pana.jpg",
    title: "Reparații Pană",
    description: "Reparații rapide pentru pană. Intervenție promptă și soluții profesionale pentru a te readuce pe drum.",
    href: "/reparatii-pana",
    features: ["Intervenție rapidă", "Reparații durabile", "Toate tipurile de pană"],
  },
]

export function Services() {
  return (
    <section className="py-16 lg:py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 lg:mb-16">
          <p className="text-primary font-semibold mb-3">Serviciile Noastre</p>
          <h2 className="font-montserrat font-bold text-3xl lg:text-4xl text-foreground mb-4 text-balance">
            Soluții Complete pentru Anvelopele Tale
          </h2>
          <p className="text-muted-foreground text-lg">
            De la vulcanizare și schimb anvelope până la depozitare și reparații de urgență, 
            oferim toate serviciile de care ai nevoie.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {services.map((service) => (
            <Card key={service.title} className="group border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg overflow-hidden">
              {/* Service Image */}
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <h3 className="absolute bottom-4 left-4 right-4 font-montserrat font-semibold text-xl text-white">
                  {service.title}
                </h3>
              </div>
              
              <CardContent className="p-5">
                <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                  {service.description}
                </p>
                
                <ul className="space-y-2 mb-5">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <span className="w-1.5 h-1.5 bg-primary rounded-full" />
                      {feature}
                    </li>
                  ))}
                </ul>
                
                <Button asChild variant="ghost" className="p-0 h-auto text-primary hover:text-primary/80 hover:bg-transparent group/btn">
                  <Link href={service.href}>
                    <span>Află mai multe</span>
                    <ArrowRight className="h-4 w-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
