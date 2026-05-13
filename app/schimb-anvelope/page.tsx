import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { FloatingContact } from "@/components/floating-contact"
import { FAQ } from "@/components/sections/faq"
import { PageCTAStrip } from "@/components/sections/cta"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Phone, CheckCircle, RefreshCw, Gauge, Settings, Star, MapPin } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { ServicePageSchema } from "@/components/schema-org"
import { absoluteUrl } from "@/lib/site-seo"

export const metadata: Metadata = {
  title: "Schimb Anvelope București | Sector 2, Sector 3 și Sector 5",
  description:
    "Schimb anvelope rapid și profesional în București. Montare, demontare, echilibrare roți. Servicii complete pentru anvelope de vară și iarnă. 4 locații.",
  keywords:
    "schimb anvelope bucuresti, montare anvelope, echilibrare roti, anvelope vara, anvelope iarna, sector 2, sector 3, sector 5",
  alternates: {
    canonical: absoluteUrl("/schimb-anvelope-bucuresti"),
  },
  openGraph: {
    title: "Schimb Anvelope București | Sector 2, Sector 3 și Sector 5",
    description: "Schimb anvelope rapid în București, aproape de tine, cu echilibrare profesională.",
    url: absoluteUrl("/schimb-anvelope-bucuresti"),
    images: ["/service-roti-bucuresti/images/page-schimb-anvelope.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Schimb Anvelope București",
    description: "Programează rapid schimbul de anvelope în Sector 2, Sector 3 și Sector 5.",
    images: ["/service-roti-bucuresti/images/page-schimb-anvelope.jpg"],
  },
}

const services = [
  {
    icon: RefreshCw,
    title: "Montare & Demontare",
    description: "Montăm și demontăm anvelope pentru toate tipurile de jante - oțel sau aliaj. Folosim echipamente care protejează jantele.",
  },
  {
    icon: Gauge,
    title: "Echilibrare Roți",
    description: "Echilibrare precisă cu echipamente computerizate. Eliminăm vibrațiile și asigurăm o uzură uniformă a anvelopelor.",
  },
  {
    icon: Settings,
    title: "Verificare Completă",
    description: "Verificăm presiunea, uzura, și starea generală a anvelopelor. Recomandări personalizate pentru siguranța ta.",
    price: "Gratuit",
  },
]

const testimonials = [
  {
    name: "Andrei M.",
    text: "Schimb sezon făcut rapid, fără zgârieturi pe jante. Mașina merge lin după echilibrare.",
    rating: 5,
  },
  {
    name: "Maria P.",
    text: "Am ajuns fără programare și au fost foarte clari cu timpul. Recomand pentru Pantelimon.",
    rating: 5,
  },
  {
    name: "Vlad T.",
    text: "Montaj și verificare presiuni — totul explicat pe scurt. Serviciu premium la preț corect.",
    rating: 5,
  },
]

const beforeAfterSlides = [
  {
    label: "Montaj",
    caption: "Demontare controlată · montaj sigur",
    src: "/service-roti-bucuresti/images/page-schimb-anvelope.jpg",
    alt: "Montaj anvelope în service București — schimb sezon profesional",
    emphasis: "before" as const,
  },
  {
    label: "Echilibrare",
    caption: "Roți echilibrate pentru rulare fără vibrații",
    src: "/service-roti-bucuresti/images/page-vulcanizare.jpg",
    alt: "Echilibrare roți și montaj anvelope în vulcanizare București",
    emphasis: "after" as const,
  },
  {
    label: "Schimb sezon",
    caption: "Pregătire completă vară / iarnă",
    src: "/service-roti-bucuresti/images/page-hotel-anvelope.jpg",
    alt: "Schimb anvelope sezoniere București — depozitare și pregătire set pentru drum",
    emphasis: "neutral" as const,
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
      <ServicePageSchema
        name="Schimb Anvelope"
        description="Schimb anvelope rapid și profesional în București, Sector 2, Sector 3 și Sector 5."
        path="/schimb-anvelope-bucuresti"
      />
      <Header />
      <main id="page-main">
        {/* Hero Section */}
        <section className="section-y bg-secondary text-secondary-foreground">
          <div className="container mx-auto px-4">
            <div className="grid items-center gap-12 lg:grid-cols-2 lg:items-center">
              <div className="space-y-7 lg:mt-8 lg:space-y-8">
                <p className="font-semibold text-primary">Schimb Anvelope Rapid</p>
                <h1 className="font-montserrat text-balance text-4xl font-bold leading-tight lg:text-5xl lg:leading-[1.08]">
                  Schimb Anvelope Profesional în{" "}
                  <span className="text-primary">București</span>
                </h1>
                <p className="text-lg leading-relaxed text-secondary-foreground/70 lg:max-w-xl">
                  Schimbă anvelopele sezoniere rapid și eficient. Oferim montare, demontare și
                  echilibrare roți cu echipamente de ultimă generație.
                </p>

                <ul className="space-y-3">
                  {["Anvelope de vară și iarnă", "Toate tipurile de vehicule", "Echipamente moderne"].map((item) => (
                    <li key={item} className="flex items-center gap-2 text-secondary-foreground/80">
                      <CheckCircle className="h-5 w-5 shrink-0 text-primary" />
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="flex flex-col items-stretch gap-4 sm:flex-row sm:items-center sm:gap-5">
                  <Button
                    asChild
                    size="lg"
                    className="h-14 min-w-[220px] justify-center bg-primary px-6 text-center font-semibold text-primary-foreground hover:bg-primary/90"
                  >
                    <a href="tel:0724028290">
                      <Phone className="mr-2 h-5 w-5" />
                      Sună acum pentru programare
                    </a>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    size="lg"
                    className="h-14 min-w-[220px] justify-center border border-secondary-foreground/40 bg-background px-6 text-center font-semibold text-foreground hover:border-foreground/40 hover:bg-muted hover:text-foreground"
                  >
                    <Link href="/contact#locatii">Vezi locațiile</Link>
                  </Button>
                </div>
              </div>

              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-2xl lg:mt-4">
                <Image
                  src="/service-roti-bucuresti/images/page-schimb-anvelope.jpg"
                  alt="Schimb anvelope București"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-[center_48%]"
                  priority
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-black/45 via-black/25 to-black/15 lg:from-black/40 lg:via-black/22"
                  aria-hidden
                />
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="section-y bg-background">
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
                    {service.price ? (
                      <p className="text-primary font-semibold">{service.price}</p>
                    ) : null}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section className="section-y bg-muted">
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

        {/* Local SEO — compact */}
        <section className="border-t border-border/60 bg-background py-10 lg:py-12">
          <div className="container mx-auto px-4">
            <div className="mx-auto flex max-w-3xl flex-col items-center gap-3 text-center">
              <MapPin className="h-5 w-5 text-primary" aria-hidden />
              <p className="text-[15px] leading-relaxed text-muted-foreground lg:text-base">
                Patru puncte de lucru în{" "}
                <span className="font-medium text-foreground">Sector 2, Sector 3 și Sector 5</span>, cu acces rapid din{" "}
                <span className="font-medium text-foreground/90">Pantelimon</span>,{" "}
                <span className="font-medium text-foreground/90">Colentina</span>,{" "}
                <span className="font-medium text-foreground/90">Doamna Ghica</span>,{" "}
                <span className="font-medium text-foreground/90">Șos. Dudești-Pantelimon</span>,{" "}
                <span className="font-medium text-foreground/90">Republica</span>,{" "}
                <span className="font-medium text-foreground/90">Rahova</span> și{" "}
                <span className="font-medium text-foreground/90">Sebastian</span> — același flux calm pentru schimb anvelope, oriunde ai ajunge mai repede.
              </p>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="border-t border-border/60 bg-muted py-10 lg:py-12">
          <div className="container mx-auto px-4">
            <div className="mx-auto mb-10 max-w-2xl text-center">
              <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-primary">Impresii</p>
              <h2 className="font-montserrat text-balance text-2xl font-bold text-foreground lg:text-3xl">
                Ce spun clienții după schimb
              </h2>
            </div>
            <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-3">
              {testimonials.map((t) => (
                <Card
                  key={t.name}
                  className="border-border/70 bg-card shadow-sm ring-1 ring-black/[0.03] transition-shadow hover:shadow-md"
                >
                  <CardContent className="flex h-full flex-col gap-4 p-6">
                    <div className="flex gap-0.5" aria-label={`${t.rating} din 5 stele`}>
                      {Array.from({ length: t.rating }).map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-primary text-primary" aria-hidden />
                      ))}
                    </div>
                    <p className="flex-1 text-sm leading-relaxed text-muted-foreground">&ldquo;{t.text}&rdquo;</p>
                    <p className="font-montserrat text-sm font-semibold text-card-foreground">{t.name}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Înainte / după — mini */}
        <section className="border-t border-border/60 bg-background py-10 lg:py-12">
          <div className="container mx-auto px-4">
            <div className="mx-auto mb-10 max-w-2xl text-center">
              <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-primary">La lucru</p>
              <h2 className="font-montserrat text-balance text-2xl font-bold text-foreground lg:text-3xl">
                Din-service: montaj, echilibrare, schimb sezon
              </h2>
            </div>
            <div className="mx-auto grid max-w-5xl gap-5 sm:grid-cols-3 sm:gap-6">
              {beforeAfterSlides.map((slide) => (
                <Card
                  key={slide.label}
                  className="overflow-hidden border-border/70 p-0 shadow-md ring-1 ring-black/[0.04]"
                >
                  <div className="relative aspect-[4/3] w-full">
                    <Image
                      src={slide.src}
                      alt={slide.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, 33vw"
                      loading="lazy"
                      className={`object-cover ${slide.emphasis === "before" ? "object-[center_55%]" : slide.emphasis === "after" ? "object-[center_42%]" : "object-[center_48%]"}`}
                    />
                    <div className="pointer-events-none absolute inset-0 bg-black/20" aria-hidden />
                    {slide.emphasis === "before" && (
                      <span className="absolute left-3 top-3 rounded-full bg-black/65 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-[2px]">
                        Înainte
                      </span>
                    )}
                    {slide.emphasis === "after" && (
                      <span className="absolute left-3 top-3 rounded-full bg-primary px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-primary-foreground shadow-sm">
                        După
                      </span>
                    )}
                    <span className="absolute bottom-3 left-3 right-3 rounded-md bg-black/55 px-3 py-2 text-center text-[11px] font-medium leading-snug text-white backdrop-blur-sm">
                      <span className="block font-montserrat text-xs font-semibold text-white">{slide.label}</span>
                      <span className="text-white/85">{slide.caption}</span>
                    </span>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <FAQ />

        <PageCTAStrip
          title="Este momentul pentru schimbul de sezon?"
          description="Montaj, demontaj și echilibrare — rapid, în Sector 2, Sector 3 și Sector 5."
          primaryLabel="Sună pentru programare"
        />
      </main>
      <Footer />
      <FloatingContact />
    </>
  )
}
