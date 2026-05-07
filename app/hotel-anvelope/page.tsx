import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { FloatingContact } from "@/components/floating-contact"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Phone, CheckCircle, ArrowRight, Warehouse, Shield, Tag, Thermometer, Eye, Bell } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export const metadata: Metadata = {
  title: "Hotel Anvelope București | Depozitare Anvelope Sector 2 și 5 | Service Roți",
  description: "Servicii de depozitare anvelope în București. Hotel anvelope cu condiții optime de stocare, securitate și prețuri accesibile. 4 locații în Sectoarele 2 și 5.",
  keywords: "hotel anvelope bucuresti, depozitare anvelope, pastrare anvelope, sector 2, sector 5, stocare anvelope",
}

const features = [
  {
    icon: Thermometer,
    title: "Condiții Optime",
    description: "Depozit cu temperatură și umiditate controlate pentru păstrarea calității anvelopelor.",
  },
  {
    icon: Shield,
    title: "Securitate",
    description: "Depozit securizat cu sistem de supraveghere video și acces controlat.",
  },
  {
    icon: Tag,
    title: "Identificare Rapidă",
    description: "Fiecare set de anvelope este etichetat pentru identificare și predare rapidă.",
  },
  {
    icon: Eye,
    title: "Inspecție la Primire",
    description: "Verificăm starea anvelopelor la primire și te informăm despre eventuale probleme.",
  },
  {
    icon: Bell,
    title: "Notificări",
    description: "Te anunțăm când este timpul să schimbi anvelopele sezoniere.",
  },
  {
    icon: Warehouse,
    title: "Spațiu Dedicat",
    description: "Rafturi speciale pentru depozitarea corectă a anvelopelor, fără deformări.",
  },
]

const pricing = [
  {
    name: "Sezon Complet",
    price: "150",
    period: "6 luni",
    description: "Pentru un set complet de 4 anvelope",
    features: [
      "Depozitare 6 luni",
      "Verificare stare anvelope",
      "Etichetare și identificare",
      "Notificare la schimb sezon",
      "Asigurare inclusa",
    ],
    popular: true,
  },
  {
    name: "Lunar",
    price: "30",
    period: "lună",
    description: "Plată lunară, fără angajament",
    features: [
      "Depozitare lunară",
      "Verificare stare anvelope",
      "Etichetare și identificare",
      "Flexibilitate maximă",
    ],
    popular: false,
  },
]

export default function HotelAnvelopePage() {
  return (
    <>
      <Header />
      <main>
        {/* Hero Section */}
        <section className="bg-secondary text-secondary-foreground py-16 lg:py-24">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <p className="text-primary font-semibold">Depozitare Anvelope</p>
                <h1 className="font-montserrat font-bold text-4xl lg:text-5xl leading-tight text-balance">
                  Hotel Anvelope în{" "}
                  <span className="text-primary">București</span>
                </h1>
                <p className="text-lg text-secondary-foreground/70 leading-relaxed">
                  Nu mai ocupa spațiu în casă sau garaj cu anvelopele sezoniere. 
                  Oferim depozitare sigură în condiții optime, la prețuri accesibile.
                </p>
                
                <ul className="space-y-3">
                  {["Condiții optime de depozitare", "Securitate garantată", "Prețuri de la 25 lei/lună"].map((item) => (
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
                  src="/images/page-hotel-anvelope.jpg"
                  alt="Hotel anvelope București"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 lg:py-24 bg-background">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <h2 className="font-montserrat font-bold text-3xl lg:text-4xl text-foreground mb-4">
                De Ce Să Alegi Serviciul Nostru?
              </h2>
              <p className="text-muted-foreground text-lg">
                Oferim cele mai bune condiții pentru depozitarea anvelopelor tale.
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {features.map((feature) => (
                <div key={feature.title} className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-montserrat font-semibold text-lg text-foreground mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section className="py-16 lg:py-24 bg-muted">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <h2 className="font-montserrat font-bold text-3xl lg:text-4xl text-foreground mb-4">
                Tarife Hotel Anvelope
              </h2>
              <p className="text-muted-foreground text-lg">
                Alege pachetul potrivit pentru tine.
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {pricing.map((plan) => (
                <Card key={plan.name} className={`relative overflow-hidden ${plan.popular ? 'border-primary shadow-lg' : ''}`}>
                  {plan.popular && (
                    <div className="absolute top-4 right-4 bg-primary text-primary-foreground text-xs font-semibold px-3 py-1 rounded-full">
                      Popular
                    </div>
                  )}
                  <CardContent className="p-8">
                    <h3 className="font-montserrat font-semibold text-xl text-card-foreground mb-2">
                      {plan.name}
                    </h3>
                    <p className="text-muted-foreground text-sm mb-4">
                      {plan.description}
                    </p>
                    <div className="mb-6">
                      <span className="font-montserrat font-bold text-4xl text-card-foreground">{plan.price}</span>
                      <span className="text-muted-foreground"> lei/{plan.period}</span>
                    </div>
                    <ul className="space-y-3 mb-6">
                      {plan.features.map((feature) => (
                        <li key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
                          <CheckCircle className="h-4 w-4 text-primary" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <Button asChild className={`w-full ${plan.popular ? 'bg-primary hover:bg-primary/90' : ''}`} variant={plan.popular ? 'default' : 'outline'}>
                      <a href="tel:0724028290">
                        <Phone className="h-4 w-4 mr-2" />
                        Rezervă Acum
                      </a>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 lg:py-24 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <h2 className="font-montserrat font-bold text-3xl lg:text-4xl mb-6">
              Depozitează Anvelopele în Siguranță
            </h2>
            <p className="text-xl text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
              Eliberează spațiu în garaj și lasă-ne să avem grijă de anvelopele tale sezoniere.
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
