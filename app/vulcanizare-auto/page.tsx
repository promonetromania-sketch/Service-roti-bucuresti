import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { FloatingContact } from "@/components/floating-contact"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Phone, CheckCircle, ArrowRight, Wrench, Shield, Clock } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export const metadata: Metadata = {
  title: "Vulcanizare Auto București | Sector 2 și Sector 5 | Service Roți",
  description: "Servicii profesionale de vulcanizare auto în București. Vulcanizare la cald și la rece, reparații anvelope, echipamente moderne. 4 locații în Sectoarele 2 și 5.",
  keywords: "vulcanizare auto bucuresti, vulcanizare sector 2, vulcanizare sector 5, reparatii anvelope, vulcanizare profesionala",
}

const services = [
  {
    title: "Vulcanizare la Cald",
    description: "Reparații permanente pentru tăieturi și găuri mai mari. Procesul de vulcanizare la cald asigură o legătură puternică și durabilă între materialele anvelopei.",
    features: ["Durabilitate maximă", "Pentru defecțiuni mari", "Garanție extinsă"],
  },
  {
    title: "Vulcanizare la Rece",
    description: "Soluție rapidă și eficientă pentru reparații minore. Ideală pentru găuri mici provocate de cuie sau obiecte ascuțite.",
    features: ["Intervenție rapidă", "Cost redus", "Pentru defecțiuni mici"],
  },
  {
    title: "Reparații Laterale",
    description: "Reparații specializate pentru deteriorări pe flancul anvelopei. Evaluăm fiecare caz pentru a determina dacă reparația este sigură.",
    features: ["Evaluare profesională", "Siguranță garantată", "Soluții personalizate"],
  },
]

const benefits = [
  "Echipamente de ultimă generație",
  "Tehnicieni cu experiență",
  "Materiale de calitate superioară",
  "Garanție pentru toate lucrările",
  "Prețuri transparente",
  "Servicii rapide",
]

export default function VulcanizareAutoPage() {
  return (
    <>
      <Header />
      <main>
        {/* Hero Section */}
        <section className="bg-secondary text-secondary-foreground py-16 lg:py-24">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <p className="text-primary font-semibold">Vulcanizare Profesională</p>
                <h1 className="font-montserrat font-bold text-4xl lg:text-5xl leading-tight text-balance">
                  Vulcanizare Auto în{" "}
                  <span className="text-primary">Sector 2 și Sector 5</span>
                </h1>
                <p className="text-lg text-secondary-foreground/70 leading-relaxed">
                  Servicii complete de vulcanizare auto în București. Oferim vulcanizare la cald și la rece, 
                  utilizând echipamente moderne și materiale de cea mai bună calitate.
                </p>
                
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
                  src="/images/page-vulcanizare.jpg"
                  alt="Vulcanizare auto București"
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
                Tipuri de Vulcanizare
              </h2>
              <p className="text-muted-foreground text-lg">
                Oferim diverse tipuri de vulcanizare pentru a răspunde nevoilor fiecărui client.
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              {services.map((service) => (
                <Card key={service.title} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                      <Wrench className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="font-montserrat font-semibold text-xl text-card-foreground mb-3">
                      {service.title}
                    </h3>
                    <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                      {service.description}
                    </p>
                    <ul className="space-y-2">
                      {service.features.map((feature) => (
                        <li key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
                          <CheckCircle className="h-4 w-4 text-primary" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-16 lg:py-24 bg-muted">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="font-montserrat font-bold text-3xl lg:text-4xl text-foreground mb-6">
                  De Ce Să Alegi Serviciile Noastre de Vulcanizare?
                </h2>
                <p className="text-muted-foreground text-lg mb-8">
                  Cu peste 15 ani de experiență în domeniu, suntem alegerea de încredere pentru 
                  servicii de vulcanizare în București.
                </p>
                
                <div className="grid sm:grid-cols-2 gap-4">
                  {benefits.map((benefit) => (
                    <div key={benefit} className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                        <CheckCircle className="h-4 w-4 text-primary" />
                      </div>
                      <span className="text-foreground font-medium">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-card p-6 rounded-xl border border-border text-center">
                  <Shield className="h-10 w-10 text-primary mx-auto mb-3" />
                  <p className="font-montserrat font-bold text-3xl text-card-foreground mb-1">100%</p>
                  <p className="text-sm text-muted-foreground">Garanție Lucrări</p>
                </div>
                <div className="bg-card p-6 rounded-xl border border-border text-center">
                  <Clock className="h-10 w-10 text-primary mx-auto mb-3" />
                  <p className="font-montserrat font-bold text-3xl text-card-foreground mb-1">30min</p>
                  <p className="text-sm text-muted-foreground">Timp Mediu</p>
                </div>
                <div className="bg-card p-6 rounded-xl border border-border text-center col-span-2">
                  <Wrench className="h-10 w-10 text-primary mx-auto mb-3" />
                  <p className="font-montserrat font-bold text-3xl text-card-foreground mb-1">15+ Ani</p>
                  <p className="text-sm text-muted-foreground">Experiență în Vulcanizare</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 lg:py-24 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <h2 className="font-montserrat font-bold text-3xl lg:text-4xl mb-6">
              Ai Nevoie de Vulcanizare?
            </h2>
            <p className="text-xl text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
              Contactează-ne acum pentru servicii profesionale de vulcanizare în București.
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
