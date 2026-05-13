import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { FloatingContact } from "@/components/floating-contact"
import { FAQ } from "@/components/sections/faq"
import { PageCTAStrip } from "@/components/sections/cta"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Phone, CheckCircle, Warehouse, Shield, Tag, Thermometer, Eye, Bell } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { ServicePageSchema } from "@/components/schema-org"
import { absoluteUrl } from "@/lib/site-seo"

export const metadata: Metadata = {
  title: "Hotel Anvelope București | Sector 2, Sector 3 și Sector 5",
  description:
    "Servicii de depozitare anvelope în București. Hotel anvelope cu condiții optime de stocare, securitate și prețuri accesibile. 4 locații în Sectoarele 2, 3 și 5.",
  keywords:
    "hotel anvelope bucuresti, depozitare anvelope, pastrare anvelope, sector 2, sector 3, sector 5, stocare anvelope",
  alternates: {
    canonical: absoluteUrl("/hotel-anvelope-bucuresti"),
  },
  openGraph: {
    title: "Hotel Anvelope București | Sector 2, Sector 3 și Sector 5",
    description: "Depozitare anvelope în siguranță, aproape de tine, în 4 locații din București.",
    url: absoluteUrl("/hotel-anvelope-bucuresti"),
    images: ["/service-roti-bucuresti/images/page-hotel-anvelope.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hotel Anvelope București",
    description: "Rezervă rapid depozitarea anvelopelor în București.",
    images: ["/service-roti-bucuresti/images/page-hotel-anvelope.jpg"],
  },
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
    price: "210",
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
    price: "35",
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

const storageCare = [
  {
    icon: Thermometer,
    title: "Temperatură controlată",
    description: "Mediu stabil, ferit de variații bruște care accelerează îmbătrânirea compusului.",
  },
  {
    icon: Tag,
    title: "Etichetare individuală",
    description: "Setul tău este marcat clar pentru identificare și predare rapidă la următorul sezon.",
  },
  {
    icon: Warehouse,
    title: "Rafturi speciale pentru depozitare",
    description: "Poziționare corectă a roților, fără puncte de presiune care deformează anvelopa.",
  },
  {
    icon: Eye,
    title: "Verificare vizuală periodică",
    description: "Inspectări regulate pentru semne vizibile de uzură sau deformări în depozit.",
  },
]

export default function HotelAnvelopePage() {
  return (
    <>
      <ServicePageSchema
        name="Hotel Anvelope"
        description="Depozitare anvelope în condiții optime în București, Sector 2, Sector 3 și Sector 5."
        path="/hotel-anvelope-bucuresti"
      />
      <Header />
      <main id="page-main">
        {/* Hero Section */}
        <section className="section-y bg-secondary text-secondary-foreground">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <p className="text-primary font-semibold">Depozitare Anvelope</p>
                <h1 className="font-montserrat font-bold text-4xl lg:text-5xl leading-tight text-balance">
                  Hotel Anvelope în București, Sector 2, Sector 3 și Sector 5
                </h1>
                <p className="text-lg text-secondary-foreground/70 leading-relaxed">
                  Nu mai ocupa spațiu în casă sau garaj cu anvelopele sezoniere. 
                  Oferim depozitare sigură în condiții optime, la prețuri accesibile.
                </p>
                
                <ul className="space-y-3">
                  {["Condiții optime de depozitare", "Securitate garantată", "Prețuri de la 35 lei/lună"].map((item) => (
                    <li key={item} className="flex items-center gap-2 text-secondary-foreground/80">
                      <CheckCircle className="h-5 w-5 text-primary" />
                      {item}
                    </li>
                  ))}
                </ul>
                
                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 items-stretch sm:items-center">
                  <Button asChild size="lg" className="w-full sm:w-auto min-w-[220px] h-14 px-6 justify-center text-center bg-primary hover:bg-primary/90 text-primary-foreground font-semibold">
                    <a href="tel:0724028290">
                      <Phone className="h-5 w-5 mr-2" />
                      Sună acum pentru programare
                    </a>
                  </Button>
                  <Button asChild variant="outline" size="lg" className="w-full sm:w-auto min-w-[220px] h-14 px-6 justify-center text-center border border-secondary-foreground/40 bg-background text-foreground hover:bg-muted hover:text-foreground hover:border-foreground/40 font-semibold">
                    <Link href="/contact#locatii">
                      Vezi locațiile
                    </Link>
                  </Button>
                </div>
              </div>
              
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="/service-roti-bucuresti/images/page-hotel-anvelope.jpg"
                  alt="Hotel anvelope București"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="section-y bg-background">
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

        {/* Zone solicitate */}
        <section className="border-y border-border/60 bg-muted/45 py-10 lg:py-12">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-3xl text-center">
              <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-primary">În oraș</p>
              <h2 className="font-montserrat mb-6 text-balance text-2xl font-bold text-foreground lg:text-3xl">
                Zone din București unde serviciul este foarte solicitat
              </h2>
              <div className="space-y-4 rounded-2xl border border-border/70 bg-card/90 px-6 py-8 text-left shadow-sm ring-1 ring-black/[0.03] sm:px-8 sm:text-center">
                <p className="text-[15px] leading-relaxed text-muted-foreground lg:text-base">
                  În rutina urbană, multe familii și firme din Pantelimon, Republica sau Colentina preferă să nu mai țină roțile în balcon sau subsol: vine schimbul de sezon, iar hotelul anvelope eliberează spațiul fără compromis la calitate.
                </p>
                <p className="text-[15px] leading-relaxed text-muted-foreground lg:text-base">
                  La fel în zone precum Doamna Ghica, Rahova sau Sebastian — după montaj, ducem setul în depozit și îl predăm când îți convine ție, fără discuții complicate despre „unde au stat” între timp.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section className="section-y bg-muted">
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
                        Cere informații rapid
                      </a>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Cum sunt păstrate anvelopele */}
        <section className="border-t border-border/60 bg-background py-10 lg:py-12">
          <div className="container mx-auto px-4">
            <div className="mx-auto mb-10 max-w-2xl text-center">
              <h2 className="font-montserrat mb-3 text-balance text-2xl font-bold text-foreground lg:text-3xl">
                Cum sunt păstrate anvelopele?
              </h2>
              <p className="text-muted-foreground text-[15px] leading-relaxed lg:text-base">
                Patru principii simple — aplicate consecvent în toate punctele noastre de lucru.
              </p>
            </div>
            <div className="mx-auto grid max-w-5xl gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
              {storageCare.map((item) => (
                <Card
                  key={item.title}
                  className="border-border/70 shadow-sm ring-1 ring-black/[0.03] transition-all hover:-translate-y-0.5 hover:shadow-md"
                >
                  <CardContent className="flex h-full flex-col gap-3 p-5 sm:p-6">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 ring-1 ring-primary/20">
                      <item.icon className="h-5 w-5 text-primary" aria-hidden />
                    </div>
                    <h3 className="font-montserrat text-base font-semibold leading-snug text-card-foreground">{item.title}</h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">{item.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <FAQ />

        <PageCTAStrip
          title="Hotel anvelope — spațiu eliberat, anvelope în siguranță"
          description="Depozitare optimă și identificare rapidă în cele 4 locații."
          primaryLabel="Sună pentru tarife"
        />
      </main>
      <Footer />
      <FloatingContact />
    </>
  )
}
