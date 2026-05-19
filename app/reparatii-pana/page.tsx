import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { FloatingContact } from "@/components/floating-contact"
import { FAQ } from "@/components/sections/faq"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  Phone,
  CheckCircle,
  AlertTriangle,
  Clock,
  Wrench,
  Shield,
  MapPin,
  Slash,
  CircleDot,
  Gauge,
  ArrowRight,
} from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { ServicePageSchema } from "@/components/schema-org"
import { absoluteUrl } from "@/lib/site-seo"

export const metadata: Metadata = {
  title: "Reparații Pană București | Sector 2, Sector 3 și Sector 5",
  description:
    "Reparații pană profesionale în București. Intervenție rapidă pentru pană de cauciuc, reparații durabile, toate tipurile de anvelope. 4 locații în Sectoarele 2, 3 și 5.",
  keywords:
    "reparatii pana bucuresti, vulcanizare pana, reparatie cauciuc, sector 2, sector 3, sector 5, urgenta pana",
  alternates: {
    canonical: absoluteUrl("/reparatii-pana-bucuresti"),
  },
  openGraph: {
    title: "Reparații Pană București | Sector 2, Sector 3 și Sector 5",
    description: "Reparații pană rapide în București, cu intervenție profesionistă aproape de tine.",
    url: absoluteUrl("/reparatii-pana-bucuresti"),
    images: ["/service-roti-bucuresti/images/page-reparatii-pana.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Reparații Pană București",
    description: "Ai pană? Sună acum pentru reparație rapidă în București.",
    images: ["/service-roti-bucuresti/images/page-reparatii-pana.jpg"],
  },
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

const zoneTagsSector2 = [
  "Pantelimon",
  "Colentina",
  "Doamna Ghica",
  "Dristor",
]

const zoneTagsSector3 = ["Republica", "Industriilor", "Bd. Basarabia", "Vergului"]

const zoneTagsSector5 = ["Rahova", "Sebastian", "13 Septembrie"]

const tireReplaceReasons = [
  {
    icon: Slash,
    title: "Tăietură în zona laterală",
    description:
      "Multe panouri laterale nu permit petice sigure la viteze și sarcini normale; unde riscul de despărțire la rulare este mare, recomandăm înlocuire.",
  },
  {
    icon: AlertTriangle,
    title: "Explozie sau ruptură violentă",
    description:
      "După pierdere bruscă de presiune sau deformări mari ale structurii, reparația nu mai este varianta responsabilă — mergem pe schimb sigur.",
  },
  {
    icon: CircleDot,
    title: "Talon deteriorat sau priză compromisă",
    description:
      "Zona de etanșare dintre anvelopă și jantă trebuie să fie impecabilă. Talon fisurat sau deteriorat înseamnă adesea pneu nou.",
  },
  {
    icon: Gauge,
    title: "Uzură avansată sau cord vizibil",
    description:
      "Când profilul este sub limite legale sau apar structuri interne, nu „lungim” viața cu petice — înlocuire pentru siguranță.",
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
      <ServicePageSchema
        name="Reparații Pană"
        description="Reparații pană profesionale în București, Sector 2, Sector 3 și Sector 5."
        path="/reparatii-pana-bucuresti"
      />
      <Header />
      <main id="page-main">
        {/* Hero Section */}
        <section className="section-y bg-secondary text-secondary-foreground">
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
                
                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 items-stretch sm:items-center">
                  <Button asChild size="lg" className="w-full sm:w-auto min-w-[220px] h-14 px-6 justify-center text-center bg-primary hover:bg-primary/90 text-primary-foreground font-semibold">
                    <a href="tel:0729088920">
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
                  src="/service-roti-bucuresti/images/page-reparatii-pana.jpg"
                  alt="Reparații pană București"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </div>
        </section>

        {/* Repair Types Section */}
        <section className="section-y bg-background">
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
        <section className="section-y bg-muted">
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
        <section className="section-y bg-background">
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

        <FAQ />

        {/* Zone acoperite */}
        <section className="border-t border-border/60 bg-background py-10 lg:py-12">
          <div className="container mx-auto px-4">
            <div className="mx-auto mb-10 max-w-2xl text-center">
              <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-primary">Local</p>
              <h2 className="font-montserrat mb-3 text-balance text-2xl font-bold text-foreground lg:text-3xl">
                Zone acoperite în Sector 2, Sector 3 și Sector 5
              </h2>
              <p className="text-muted-foreground text-[15px] leading-relaxed lg:text-base">
                Patru puncte de lucru în București, poziționate pentru acces rezonabil din cartiere aglomerate — inclusiv Sector 3, Dudești Pantelimon și Republica. Intră direct pentru pană sau întreabă la telefon dacă nu ești sigur care locație îți este mai la îndemână.
              </p>
            </div>
            <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
              <Card className="border-border/70 shadow-md ring-1 ring-black/[0.03] transition-shadow hover:shadow-lg">
                <CardContent className="space-y-4 p-6">
                  <div className="flex items-center gap-2 text-primary">
                    <MapPin className="h-5 w-5 shrink-0" aria-hidden />
                    <span className="font-montserrat text-sm font-bold uppercase tracking-wide text-foreground">Sector 2</span>
                  </div>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    Pantelimon, Colentina, Doamna Ghica și Dristor — zone cu mult start-stop și solicitare la anvelope în rutina zilnică.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {zoneTagsSector2.map((z) => (
                      <span
                        key={z}
                        className="rounded-full border border-border/80 bg-muted/50 px-3 py-1 text-xs font-medium text-foreground/90"
                      >
                        {z}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
              <Card className="border-border/70 shadow-md ring-1 ring-black/[0.03] transition-shadow hover:shadow-lg">
                <CardContent className="space-y-4 p-6">
                  <div className="flex items-center gap-2 text-primary">
                    <MapPin className="h-5 w-5 shrink-0" aria-hidden />
                    <span className="font-montserrat text-sm font-bold uppercase tracking-wide text-foreground">Sector 3</span>
                  </div>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    Republica, Industriilor, Bd. Basarabia și Vergului — zone deservite în Sector 3 pentru intervenții rapide la pană.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {zoneTagsSector3.map((z) => (
                      <span
                        key={z}
                        className="rounded-full border border-border/80 bg-muted/50 px-3 py-1 text-xs font-medium text-foreground/90"
                      >
                        {z}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
              <Card className="border-border/70 shadow-md ring-1 ring-black/[0.03] transition-shadow hover:shadow-lg">
                <CardContent className="space-y-4 p-6">
                  <div className="flex items-center gap-2 text-primary">
                    <MapPin className="h-5 w-5 shrink-0" aria-hidden />
                    <span className="font-montserrat text-sm font-bold uppercase tracking-wide text-foreground">Sector 5</span>
                  </div>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    Rahova, Sebastian și zona 13 Septembrie — acces util pentru trafic mixt și drumuri cu denivelări, unde verificarea după pană merită făcută corect.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {zoneTagsSector5.map((z) => (
                      <span
                        key={z}
                        className="rounded-full border border-border/80 bg-muted/50 px-3 py-1 text-xs font-medium text-foreground/90"
                      >
                        {z}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Când nu mai poate fi reparată */}
        <section className="border-t border-border/60 bg-muted/40 py-10 lg:py-12">
          <div className="container mx-auto px-4">
            <div className="mx-auto mb-10 max-w-2xl text-center">
              <h2 className="font-montserrat mb-3 text-balance text-2xl font-bold text-foreground lg:text-3xl">
                Când nu mai poate fi reparată anvelopa?
              </h2>
              <p className="text-muted-foreground text-[15px] leading-relaxed lg:text-base">
                Peticele sunt excelente când sunt indicate tehnic. În situațiile de mai jos, înlocuirea este varianta sigură și sinceră.
              </p>
            </div>
            <div className="mx-auto grid max-w-5xl gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
              {tireReplaceReasons.map((item) => (
                <Card
                  key={item.title}
                  className="group border-border/70 bg-card shadow-sm ring-1 ring-black/[0.03] transition-all hover:-translate-y-0.5 hover:shadow-md"
                >
                  <CardContent className="flex h-full flex-col gap-3 p-5">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 ring-1 ring-primary/20 transition-colors group-hover:bg-primary/[0.14]">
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

        {/* CTA final premium */}
        <section className="relative overflow-hidden border-t border-white/10 bg-zinc-950 py-11 text-white lg:py-12">
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,rgba(220,38,38,0.14)_0%,transparent_45%,rgba(0,0,0,0.35)_100%)]" aria-hidden />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/35" aria-hidden />
          <div className="container relative mx-auto px-4 text-center">
            <h2 className="font-montserrat mx-auto mb-3 max-w-3xl text-balance text-2xl font-bold tracking-tight sm:text-[1.65rem] lg:text-3xl">
              Ai făcut pană în București?
            </h2>
            <p className="mx-auto mb-7 max-w-xl text-sm leading-relaxed text-white/85 sm:text-[15px] lg:text-base">
              Sună pentru ghidare rapidă și vino la cea mai apropiată locație — reparație onestă când se poate, recomandare clară când trebuie schimbată anvelopa.
            </p>
            <div className="flex flex-col items-center justify-center gap-2.5 sm:flex-row sm:flex-wrap">
              <Button
                asChild
                size="lg"
                className="h-12 min-w-[200px] bg-primary font-semibold text-primary-foreground shadow-[0_10px_32px_rgba(220,38,38,0.32)] transition-[transform,box-shadow] duration-200 hover:-translate-y-px hover:bg-primary/92 sm:h-[52px]"
              >
                <a href="tel:0729088920">
                  <Phone className="mr-2 h-5 w-5" />
                  Sună acum
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="h-12 min-w-[200px] border-2 border-white/78 bg-white/10 font-semibold text-white backdrop-blur-sm transition-[transform,colors] duration-200 hover:-translate-y-px hover:bg-white hover:text-zinc-900 sm:h-[52px]"
              >
                <Link href="/contact#locatii">
                  <MapPin className="mr-2 h-5 w-5" />
                  Vezi locațiile
                </Link>
              </Button>
            </div>
            <p className="mt-6">
              <Link
                href="/contact"
                className="inline-flex items-center gap-1 text-sm font-medium text-primary transition-colors hover:text-primary/90"
              >
                Deschide pagina Contact
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </p>
          </div>
        </section>
      </main>
      <Footer />
      <FloatingContact />
    </>
  )
}
