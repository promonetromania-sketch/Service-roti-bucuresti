import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { FloatingContact } from "@/components/floating-contact"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Phone, CheckCircle, ArrowRight, RefreshCw, Gauge, Settings } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export const metadata: Metadata = {
  title: "Schimb Anvelope București | Montare Anvelope Sector 2 și 5 | Service Roți",
  description: "Schimb anvelope rapid și profesional în București. Montare, demontare, echilibrare roți. Servicii complete pentru anvelope de vară și iarnă. 4 locații.",
  keywords: "schimb anvelope bucuresti, montare anvelope, echilibrare roti, anvelope vara, anvelope iarna, sector 2, sector 5",
}

const services = [
  {
    icon: RefreshCw,
    title: "Montare & Demontare",
    description: "Montăm și demontăm anvelope pentru toate tipurile de jante - oțel sau aliaj. Folosim echipamente care protejează jantele.",
    price: "de la 30 lei/roată",
  },
  {
    icon: Gauge,
    title: "Echilibrare Roți",
    description: "Echilibrare precisă cu echipamente computerizate. Eliminăm vibrațiile și asigurăm o uzură uniformă a anvelopelor.",
    price: "de la 25 lei/roată",
  },
  {
    icon: Settings,
    title: "Verificare Completă",
    description: "Verificăm presiunea, uzura, și starea generală a anvelopelor. Recomandări personalizate pentru siguranța ta.",
    price: "Gratuit",
  },
]

const steps = [
  {
    number: "01",
    title: "Programare sau Vizită",
    description: "Sună pentru programare sau vino direct la una dintre cele 4 locații.",
  },
  {
    number: "02",
    title: "Evaluare Gratuită",
    description: "Verificăm starea anvelopelor și discutăm opțiunile disponibile.",
  },
  {
    number: "03",
    title: "Schimb Rapid",
    description: "Realizăm schimbul complet în aproximativ 20-30 de minute.",
  },
  {
    number: "04",
    title: "Verificare Finală",
    description: "Verificăm presiunea și echilibrarea, apoi ești gata de drum!",
  },
]

export default function SchimbAnvelopePage() {
  return (
    <>
      <Header />
      <main>
        {/* Hero Section */}
        <section className="bg-secondary text-secondary-foreground py-16 lg:py-24">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <p className="text-primary font-semibold">Schimb Anvelope Rapid</p>
                <h1 className="font-montserrat font-bold text-4xl lg:text-5xl leading-tight text-balance">
                  Schimb Anvelope Profesional în{" "}
                  <span className="text-primary">București</span>
                </h1>
                <p className="text-lg text-secondary-foreground/70 leading-relaxed">
                  Schimbă anvelopele sezoniere rapid și eficient. Oferim montare, demontare și 
                  echilibrare roți cu echipamente de ultimă generație.
                </p>
                
                <ul className="space-y-3">
                  {["Anvelope de vară și iarnă", "Toate tipurile de vehicule", "Echipamente moderne"].map((item) => (
                    <li key={item} className="flex items-center gap-2 text-secondary-foreground/80">
                      <CheckCircle className="h-5 w-5 text-primary" />
                      {item}
                    </li>
                  ))}
                </ul>
                
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold">
                    <a href="tel:0724028290">
                      <Phone className="h-5 w-5 mr-2" />
                      Sună Acum
                    </a>
                  </Button>
                  <Button asChild variant="outline" size="lg" className="border-secondary-foreground/20">
                    <Link href="/contact#locatii">
                      Vezi Locațiile
                      <ArrowRight className="h-5 w-5 ml-2" />
                    </Link>
                  </Button>
                </div>
              </div>
              
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="/images/page-schimb-anvelope.jpg"
                  alt="Schimb anvelope București"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="py-16 lg:py-24 bg-background">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <h2 className="font-montserrat font-bold text-3xl lg:text-4xl text-foreground mb-4">
                Servicii de Schimb Anvelope
              </h2>
              <p className="text-muted-foreground text-lg">
                Pachete complete pentru schimbul anvelopelor tale, la prețuri competitive.
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              {services.map((service) => (
                <Card key={service.title} className="hover:shadow-lg transition-shadow text-center">
                  <CardContent className="p-8">
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                      <service.icon className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="font-montserrat font-semibold text-xl text-card-foreground mb-3">
                      {service.title}
                    </h3>
                    <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                      {service.description}
                    </p>
                    <p className="text-primary font-semibold">{service.price}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section className="py-16 lg:py-24 bg-muted">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <h2 className="font-montserrat font-bold text-3xl lg:text-4xl text-foreground mb-4">
                Cum Funcționează?
              </h2>
              <p className="text-muted-foreground text-lg">
                Proces simplu și rapid pentru schimbul anvelopelor tale.
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {steps.map((step, index) => (
                <div key={step.number} className="relative">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto mb-4 font-montserrat font-bold text-xl">
                      {step.number}
                    </div>
                    <h3 className="font-montserrat font-semibold text-lg text-foreground mb-2">
                      {step.title}
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      {step.description}
                    </p>
                  </div>
                  
                  {index < steps.length - 1 && (
                    <div className="hidden lg:block absolute top-8 left-[60%] w-[80%] h-0.5 bg-border" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 lg:py-24 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <h2 className="font-montserrat font-bold text-3xl lg:text-4xl mb-6">
              Este Timpul Să Schimbi Anvelopele?
            </h2>
            <p className="text-xl text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
              Nu aștepta până este prea târziu. Programează-te acum pentru schimbul anvelopelor sezoniere.
            </p>
            <Button asChild size="lg" className="bg-secondary text-secondary-foreground hover:bg-secondary/90 font-semibold h-14 px-8">
              <a href="tel:0724028290">
                <Phone className="h-5 w-5 mr-2" />
                Sună Acum: 0724 028 290
              </a>
            </Button>
          </div>
        </section>
      </main>
      <Footer />
      <FloatingContact />
    </>
  )
}
