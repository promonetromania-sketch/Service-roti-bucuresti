import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { FloatingContact } from "@/components/floating-contact"
import { FAQ } from "@/components/sections/faq"
import { PageCTAStrip } from "@/components/sections/cta"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  Phone,
  CheckCircle,
  Wrench,
  Shield,
  Clock,
  Star,
  MapPin,
  Gauge,
  Droplets,
  Pin,
  Slash,
} from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { ServicePageSchema } from "@/components/schema-org"
import { absoluteUrl } from "@/lib/site-seo"

export const metadata: Metadata = {
  title: "Vulcanizare Auto București | Sector 2, Sector 3 și Sector 5",
  description:
    "Servicii profesionale de vulcanizare auto în București. Vulcanizare la cald și la rece, reparații anvelope, echipamente moderne. 4 locații în Sectoarele 2, 3 și 5.",
  keywords:
    "vulcanizare auto bucuresti, vulcanizare sector 2, vulcanizare sector 3, vulcanizare sector 5, reparatii anvelope, vulcanizare profesionala",
  alternates: {
    canonical: absoluteUrl("/vulcanizare-auto-bucuresti"),
  },
  openGraph: {
    title: "Vulcanizare Auto București | Sector 2, Sector 3 și Sector 5",
    description: "Vulcanizare rapidă în Sector 2, Sector 3 și Sector 5, aproape de tine, cu 4 locații în București.",
    url: absoluteUrl("/vulcanizare-auto-bucuresti"),
    images: ["/service-roti-bucuresti/images/page-vulcanizare.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Vulcanizare Auto București",
    description: "Sună acum pentru programare la vulcanizare în București.",
    images: ["/service-roti-bucuresti/images/page-vulcanizare.jpg"],
  },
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

const urgentSignals = [
  {
    icon: Gauge,
    title: "Vibrații în volan",
    description: "Semnal că roata nu mai rulează uniform — merită verificare și echilibrare după diagnostic.",
  },
  {
    icon: Droplets,
    title: "Pierdere rapidă de presiune",
    description: "Presiune care scade vizibil în ore sau peste noapte — oprește și cere evaluare la vulcanizare.",
  },
  {
    icon: Pin,
    title: "Cui sau obiect ascuțit",
    description: "Pană clasică în bandă de rulare — în multe cazuri se poate repara rapid dacă structura permite.",
  },
  {
    icon: Slash,
    title: "Tăietură laterală",
    description: "Flancul este zona sensibilă — stabilim dacă există soluție sigură sau dacă e mai bine cu pneu nou.",
  },
]

const vulcanizareTestimonials = [
  {
    name: "Elena C.",
    rating: 5,
    text: "Pană pe drum spre muncă — au primit repede roata, vulcanizare clară și am plecat în sub jumătate de oră.",
  },
  {
    name: "Mihai R.",
    rating: 5,
    text: "Totul explicat înainte de lucrare, fără presiune în plus. Profesioniști și ordine în service.",
  },
  {
    name: "George L.",
    rating: 5,
    text: "Am sunat pentru presiune ciudată și s-a dovedit petec mic. Intervenție rapidă, preț corect.",
  },
]

const vulcanizareBeforeAfter = [
  {
    label: "Anvelopă avariată",
    caption: "Diagnostic înainte de intervenție",
    src: "/service-roti-bucuresti/images/page-reparatii-pana.jpg",
    alt: "Anvelopă cu pană sau deteriorare — evaluare vulcanizare București",
    badge: "before" as const,
  },
  {
    label: "După reparație",
    caption: "Vulcanizare și verificare presiuni",
    src: "/service-roti-bucuresti/images/page-vulcanizare.jpg",
    alt: "Reparație vulcanizare anvelope București — service profesional",
    badge: "after" as const,
  },
  {
    label: "Roată pregătită",
    caption: "Montaj și echilibrare la nevoie",
    src: "/service-roti-bucuresti/images/page-schimb-anvelope.jpg",
    alt: "Montaj roată și verificare după reparație vulcanizare",
    badge: "neutral" as const,
  },
]

export default function VulcanizareAutoPage() {
  return (
    <>
      <ServicePageSchema
        name="Vulcanizare Auto"
        description="Servicii profesionale de vulcanizare auto în București, Sector 2, Sector 3 și Sector 5."
        path="/vulcanizare-auto-bucuresti"
      />
      <Header />
      <main id="page-main">
        {/* Hero Section */}
        <section className="section-y bg-secondary text-secondary-foreground">
          <div className="container mx-auto px-4">
            <div className="grid items-center gap-12 lg:grid-cols-2 lg:items-center">
              <div className="space-y-7 lg:mt-8 lg:space-y-8">
                <p className="font-semibold text-primary">Vulcanizare Profesională</p>
                <h1 className="font-montserrat text-balance text-4xl font-bold leading-tight lg:text-5xl lg:leading-[1.08]">
                  Vulcanizare Auto în{" "}
                  <span className="text-primary">Sector 2, Sector 3 și Sector 5</span>
                </h1>
                <p className="text-lg leading-relaxed text-secondary-foreground/70 lg:max-w-xl">
                  Servicii complete de vulcanizare auto în București. Oferim vulcanizare la cald și la rece,
                  utilizând echipamente moderne și materiale de cea mai bună calitate.
                </p>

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
                  src="/service-roti-bucuresti/images/page-vulcanizare.jpg"
                  alt="Vulcanizare auto București"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-[center_46%]"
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
            <div className="mx-auto mb-8 max-w-3xl text-center lg:mb-9">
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
        <section className="section-y bg-muted">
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

        {/* Când trebuie să vii urgent */}
        <section className="border-t border-border/60 bg-background py-10 lg:py-12">
          <div className="container mx-auto px-4">
            <div className="mx-auto mb-10 max-w-3xl text-center">
              <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-primary">Urgență</p>
              <h2 className="font-montserrat text-balance text-2xl font-bold text-foreground lg:text-3xl">
                Când trebuie să vii urgent?
              </h2>
              <p className="mt-3 text-[15px] text-muted-foreground lg:text-base">
                Semnale frecvente — dacă le recunoști, nu amâna drumul la vulcanizare.
              </p>
            </div>
            <div className="mx-auto grid max-w-5xl gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
              {urgentSignals.map((item) => (
                <Card
                  key={item.title}
                  className="border-border/70 shadow-sm ring-1 ring-black/[0.03] transition-all hover:-translate-y-0.5 hover:shadow-md"
                >
                  <CardContent className="flex h-full flex-col gap-3 p-5 sm:p-6">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 ring-1 ring-primary/20">
                      <item.icon className="h-5 w-5 text-primary" aria-hidden />
                    </div>
                    <h3 className="font-montserrat text-base font-semibold text-card-foreground">{item.title}</h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">{item.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Zone locale */}
        <section className="border-t border-border/60 bg-muted/45 py-10 lg:py-12">
          <div className="container mx-auto px-4">
            <div className="mx-auto flex max-w-3xl flex-col items-center gap-3 text-center">
              <MapPin className="h-5 w-5 text-primary" aria-hidden />
              <p className="text-[15px] leading-relaxed text-muted-foreground lg:text-base">
                Vulcanizare în <span className="font-medium text-foreground">Sector 2, Sector 3 și Sector 5</span>, la distanță practică din{" "}
                <span className="font-medium text-foreground/90">Pantelimon</span>,{" "}
                <span className="font-medium text-foreground/90">Colentina</span>,{" "}
                <span className="font-medium text-foreground/90">Doamna Ghica</span>,{" "}
                <span className="font-medium text-foreground/90">Dudești-Pantelimon</span>,{" "}
                <span className="font-medium text-foreground/90">Republica</span>,{" "}
                <span className="font-medium text-foreground/90">Rahova</span>,{" "}
                <span className="font-medium text-foreground/90">Sebastian</span> și{" "}
                <span className="font-medium text-foreground/90">13 Septembrie</span> — același standard în toate punctele de lucru.
              </p>
            </div>
          </div>
        </section>

        {/* Testimoniale */}
        <section className="border-t border-border/60 bg-background py-10 lg:py-12">
          <div className="container mx-auto px-4">
            <div className="mx-auto mb-10 max-w-2xl text-center">
              <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-primary">Încredere</p>
              <h2 className="font-montserrat text-balance text-2xl font-bold text-foreground lg:text-3xl">
                Impresii de la clienți
              </h2>
            </div>
            <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-3">
              {vulcanizareTestimonials.map((t) => (
                <Card
                  key={t.name}
                  className="border-border/70 bg-card shadow-sm ring-1 ring-black/[0.03] transition-all hover:-translate-y-0.5 hover:shadow-lg"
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

        {/* Înainte / după */}
        <section className="border-t border-border/60 bg-muted/35 py-10 lg:py-12">
          <div className="container mx-auto px-4">
            <div className="mx-auto mb-10 max-w-2xl text-center">
              <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-primary">Rezultate</p>
              <h2 className="font-montserrat text-balance text-2xl font-bold text-foreground lg:text-3xl">
                De la pană la roată gata de drum
              </h2>
            </div>
            <div className="mx-auto grid max-w-5xl gap-5 sm:grid-cols-3 sm:gap-6">
              {vulcanizareBeforeAfter.map((slide) => (
                <Card key={slide.label} className="overflow-hidden border-border/70 p-0 shadow-md ring-1 ring-black/[0.04]">
                  <div className="relative aspect-[4/3] w-full">
                    <Image
                      src={slide.src}
                      alt={slide.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, 33vw"
                      loading="lazy"
                      className={`object-cover ${slide.badge === "before" ? "object-[center_52%]" : slide.badge === "after" ? "object-[center_44%]" : "object-[center_48%]"}`}
                    />
                    <div className="pointer-events-none absolute inset-0 bg-black/22" aria-hidden />
                    {slide.badge === "before" && (
                      <span className="absolute left-3 top-3 rounded-full bg-black/68 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-[2px]">
                        Înainte
                      </span>
                    )}
                    {slide.badge === "after" && (
                      <span className="absolute left-3 top-3 rounded-full bg-primary px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-primary-foreground shadow-sm">
                        După
                      </span>
                    )}
                    <span className="absolute bottom-3 left-3 right-3 rounded-md bg-black/58 px-3 py-2 text-center text-[11px] font-medium leading-snug text-white backdrop-blur-sm">
                      <span className="block font-montserrat text-xs font-semibold">{slide.label}</span>
                      <span className="text-white/88">{slide.caption}</span>
                    </span>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <FAQ />

        <PageCTAStrip
          title="Ai nevoie de vulcanizare în București?"
          description="Sună pentru interval rapid sau deschide una din cele 4 locații."
          primaryLabel="Sună acum"
        />
      </main>
      <Footer />
      <FloatingContact />
    </>
  )
}
