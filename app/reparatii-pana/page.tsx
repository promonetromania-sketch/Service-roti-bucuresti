import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { FloatingContact } from "@/components/floating-contact"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Phone, CheckCircle, ArrowRight, AlertTriangle, Clock, Wrench, Shield } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export const metadata: Metadata = {
  title: "Reparații Pană București | Vulcanizare Urgență Sector 2 și 5 | Service Roți",
  description: "Reparații pană profesionale în București. Intervenție rapidă pentru pană de cauciuc, reparații durabile, toate tipurile de anvelope. 4 locații în Sectoarele 2 și 5.",
  keywords: "reparatii pana bucuresti, vulcanizare pana, reparatie cauciuc, sector 2, sector 5, urgenta pana",
}

const repairTypes = [
  {
    title: "Pană din Cui sau Obiecte Ascuțite",
    description: "Cea mai comună cauză de pană. Reparația se face prin vulcanizare la rece sau la cald, în funcție de dimensiunea găurii.",
    time: "15-20 min",
  },
  {
    title: "Tăieturi pe Banda de Rulare",
    description: "Pentru tăieturi mai mari pe suprafața de contact, folosim vulcanizare la cald pentru o reparație durabilă.",
    time: "20-30 min",
  },
  {
    title: "Deteriorări la Bord",
    description: "Evaluăm fiecare caz individual. În unele situații, reparația este posibilă, în altele recomandăm înlocuirea.",
    time: "Evaluare",
  },
]

const advantages = [
  {
    icon: Clock,
    title: "Intervenție Rapidă",
    description: "Reparăm pana în cel mai scurt timp posibil pentru a te readuce pe drum.",
  },
  {
    icon: Wrench,
    title: "Reparații Durabile",
    description: "Folosim materiale și tehnici profesionale pentru reparații care rezistă în timp.",
  },
  {
    icon: Shield,
    title: "Garanție",
    description: "Oferim garanție pentru toate reparațiile efectuate.",
  },
  {
    icon: AlertTriangle,
    title: "Evaluare Onestă",
    description: "Dacă reparația nu este sigură, îți recomandăm înlocuirea anvelopei.",
  },
]

export default function ReparatiiPanaPage() {
  return (
    <>
      <Header />
      <main>
        {/* Hero Section */}
        <section className="bg-secondary text-secondary-foreground py-16 lg:py-24">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium">
                  <AlertTriangle className="h-4 w-4" />
                  Serviciu de Urgență
                </div>
                <h1 className="font-montserrat font-bold text-4xl lg:text-5xl leading-tight text-balance">
                  Reparații Pană în{" "}
                  <span className="text-primary">București</span>
                </h1>
                <p className="text-lg text-secondary-foreground/70 leading-relaxed">
                  Ai rămas în pană? Nu intră în panică! Vino la oricare dintre cele 4 locații 
                  ale noastre pentru o reparație rapidă și profesională.
                </p>
                
                <ul className="space-y-3">
                  {["Reparații în 15-30 minute", "Garanție pentru lucrări", "Prețuri accesibile"].map((item) => (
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
                  src="/images/page-reparatii-pana.jpg"
                  alt="Reparații pană București"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </div>
        </section>

        {/* Repair Types Section */}
        <section className="py-16 lg:py-24 bg-background">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <h2 className="font-montserrat font-bold text-3xl lg:text-4xl text-foreground mb-4">
                Tipuri de Reparații
              </h2>
              <p className="text-muted-foreground text-lg">
                Reparăm diverse tipuri de defecțiuni, de la găuri mici până la tăieturi mai mari.
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              {repairTypes.map((type) => (
                <Card key={type.title} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                        <Wrench className="h-6 w-6 text-primary" />
                      </div>
                      <span className="text-sm bg-accent text-accent-foreground px-3 py-1 rounded-full font-medium">
                        {type.time}
                      </span>
                    </div>
                    <h3 className="font-montserrat font-semibold text-lg text-card-foreground mb-3">
                      {type.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {type.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Advantages Section */}
        <section className="py-16 lg:py-24 bg-muted">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <h2 className="font-montserrat font-bold text-3xl lg:text-4xl text-foreground mb-4">
                De Ce Să Alegi Serviciul Nostru?
              </h2>
              <p className="text-muted-foreground text-lg">
                Suntem dedicați să te readucem pe drum cât mai repede posibil.
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {advantages.map((advantage) => (
                <div key={advantage.title} className="text-center">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <advantage.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="font-montserrat font-semibold text-lg text-foreground mb-2">
                    {advantage.title}
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    {advantage.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Tips Section */}
        <section className="py-16 lg:py-24 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="bg-secondary rounded-2xl p-8 lg:p-12">
                <h2 className="font-montserrat font-bold text-2xl lg:text-3xl text-secondary-foreground mb-6">
                  Ce Să Faci Când Ai Pană?
                </h2>
                <ol className="space-y-4">
                  {[
                    "Oprește mașina într-un loc sigur, departe de trafic.",
                    "Pornește luminile de avarie și pune triunghiul reflectorizant.",
                    "Verifică dacă poți schimba cu roata de rezervă sau sună pentru asistență.",
                    "Dacă ai pană reparabilă, vino la una dintre locațiile noastre.",
                    "Nu conduce pe distanțe lungi cu anvelope deteriorate.",
                  ].map((tip, index) => (
                    <li key={index} className="flex items-start gap-4 text-secondary-foreground/80">
                      <span className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center shrink-0 font-semibold">
                        {index + 1}
                      </span>
                      <span className="pt-1">{tip}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 lg:py-24 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <h2 className="font-montserrat font-bold text-3xl lg:text-4xl mb-6">
              Ai Rămas în Pană?
            </h2>
            <p className="text-xl text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
              Nu pierde timpul. Sună acum și vino la cea mai apropiată locație pentru o reparație rapidă.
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
