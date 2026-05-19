import type { Metadata } from "next"
import type { LucideIcon } from "lucide-react"
import type { ReactNode } from "react"
import Link from "next/link"
import Image from "next/image"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { FloatingContact } from "@/components/floating-contact"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  Phone,
  MapPin,
  ArrowRight,
  Gauge,
  AlertTriangle,
  ShieldCheck,
  Wrench,
  Info,
  Sparkles,
  Droplets,
} from "lucide-react"
import { IndreptatJanteFaq } from "./indreptat-jante-faq"
import { ServicePageSchema } from "@/components/schema-org"
import { absoluteUrl } from "@/lib/site-seo"

/** Imagini dedicate paginii — `public/images/indreptat-jante/` */
const IJ = {
  hero: "/images/indreptat-jante/indreptat-jante-bucuresti-hero.webp.jpg",
  jantaIndoita: "/images/indreptat-jante/janta-indoita-sector-2.webp.jpg",
  aparat: "/images/indreptat-jante/aparat-indreptat-jante.webp.jpg",
  aliaj: "/images/indreptat-jante/indreptare-jante-aliaj.webp.jpg",
} as const

const OG_IMAGE = IJ.hero

export const metadata: Metadata = {
  title: "Îndreptat Jante București Sector 2, Sector 3 și Sector 5",
  description:
    "Ai jante îndoite sau vibrații în volan? Servicii de îndreptat jante în București, Sector 2, Sector 3 și Sector 5: Pantelimon, Colentina, Dudești Pantelimon, Republica, Rahova.",
  keywords:
    "indreptat jante bucuresti, jante indoite, vulcanizare sector 2, vulcanizare sector 5, pantelimon, rahova, colentina, echilibrare roti",
  alternates: {
    canonical: absoluteUrl("/indreptat-jante-bucuresti"),
  },
  openGraph: {
    title: "Îndreptat Jante București Sector 2, Sector 3 și Sector 5",
    description:
      "Diagnostic și îndreptare jante după impact, cu recomandări pentru echilibrare și siguranță la rulare.",
    url: absoluteUrl("/indreptat-jante-bucuresti"),
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Îndreptat Jante București Sector 2, Sector 3 și Sector 5",
    description: "Servicii pentru jante deformate, vibrații și roți dezechilibrate în București.",
    images: [OG_IMAGE],
  },
}

/** Spațiere premium uniformă între secțiuni */
const sec = "border-b border-border/50 py-10 sm:py-11 lg:py-[3.35rem]"
/** Container principal — mai lat pe desktop; mobil rămâne max-w-5xl + padding compact */
const inner =
  "mx-auto w-full max-w-5xl px-4 sm:px-6 lg:max-w-6xl lg:px-8 xl:max-w-7xl xl:px-10"
/** Paragrafe o singură coloană — plată ușor mai mare pe lg/xl, fără ultra-wide */
const read =
  "mx-auto w-full max-w-[40rem] text-[17px] leading-[1.72] text-foreground/92 sm:text-[1.05rem] lg:max-w-[42rem] xl:max-w-[44rem]"
const readWide =
  "mx-auto w-full max-w-[40rem] text-[17px] leading-[1.72] text-foreground/92 sm:text-[1.05rem] lg:max-w-[46rem] xl:max-w-[48rem]"
/** Grid-uri / blocuri care ocupă lățimea containerului pe desktop */
const contentGrid = "mx-auto mt-7 grid w-full gap-6 lg:grid-cols-2 lg:gap-8 xl:gap-10"
const h2 =
  "font-montserrat mb-5 scroll-mt-28 border-l-[3px] border-primary pl-4 text-2xl font-bold tracking-tight text-foreground sm:mb-6 sm:text-3xl lg:pl-5 lg:text-[1.75rem]"
const h3 = "font-montserrat mb-3 text-lg font-semibold text-foreground sm:text-xl"

function CtaRow({
  className = "",
  variant = "light",
}: {
  className?: string
  variant?: "light" | "dark"
}) {
  const wrap =
    variant === "dark"
      ? "rounded-2xl border border-white/15 bg-black/35 p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.07)] backdrop-blur-md"
      : "rounded-2xl border border-border/70 bg-gradient-to-br from-card via-card to-muted/25 p-5 shadow-sm ring-1 ring-black/[0.03] transition-shadow duration-300 hover:shadow-md"

  return (
    <div className={`${wrap} ${className}`}>
      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
        <Button
          asChild
          size="lg"
          className="h-14 min-w-[220px] justify-center bg-primary px-6 font-semibold text-primary-foreground shadow-[0_8px_30px_rgba(220,38,38,0.35)] transition-transform duration-300 hover:bg-primary/92 hover:brightness-[1.03]"
        >
          <a href="tel:0729088920">
            <Phone className="mr-2 h-5 w-5 shrink-0" />
            Sună acum
          </a>
        </Button>
        <Button
          asChild
          variant="outline"
          size="lg"
          className={`h-14 min-w-[220px] justify-center font-semibold transition-colors duration-300 ${
            variant === "dark"
              ? "border-2 border-white/75 bg-white/10 text-white backdrop-blur-sm hover:border-white hover:bg-white hover:text-zinc-900"
              : "border-2 border-primary/25 bg-background hover:border-primary/45 hover:bg-muted/40"
          }`}
        >
          <Link href="/contact#locatii">
            <MapPin className="mr-2 h-5 w-5 shrink-0" />
            Vezi locațiile
          </Link>
        </Button>
        <Button
          asChild
          variant="secondary"
          size="lg"
          className={`h-14 min-w-[220px] justify-center font-semibold transition-colors duration-300 ${
            variant === "dark"
              ? "border border-white/25 bg-transparent text-white hover:bg-white/12"
              : ""
          }`}
        >
          <a href="tel:0729088920">Programează-te rapid</a>
        </Button>
      </div>
    </div>
  )
}

/** Strip conversie scurt — text nou permis de brief */
function MiniConversionStrip({
  kicker,
  title,
  buttonHref,
  buttonLabel,
}: {
  kicker: string
  title: string
  buttonHref: string
  buttonLabel: string
}) {
  const isTel = buttonHref.startsWith("tel:")
  return (
    <div className="rounded-2xl border border-primary/25 bg-gradient-to-r from-primary/[0.07] via-background to-muted/40 p-5 shadow-sm ring-1 ring-black/[0.04] transition-shadow duration-300 hover:shadow-md sm:flex sm:items-center sm:justify-between sm:gap-6 sm:p-6">
      <div className="mb-4 sm:mb-0">
        <p className="mb-1 text-xs font-bold uppercase tracking-[0.14em] text-primary">{kicker}</p>
        <p className="max-w-xl font-montserrat text-base font-semibold leading-snug text-foreground sm:text-lg">{title}</p>
      </div>
      <Button
        asChild
        className="h-12 shrink-0 bg-primary px-6 font-semibold text-primary-foreground shadow-md transition-transform duration-300 hover:bg-primary/92 hover:brightness-[1.03]"
      >
        {isTel ? (
          <a href={buttonHref}>{buttonLabel}</a>
        ) : (
          <Link href={buttonHref}>{buttonLabel}</Link>
        )}
      </Button>
    </div>
  )
}

function SectionDivider() {
  return (
    <div className={`${inner}`}>
      <div className="h-px w-full bg-gradient-to-r from-transparent via-border to-transparent" aria-hidden />
    </div>
  )
}

/** Bandă CTA întunecată — mijloc pagină */
function MidDarkCtaBand() {
  return (
    <section className="relative border-y border-white/10 bg-zinc-950 py-11 text-white lg:py-12">
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,rgba(220,38,38,0.14)_0%,transparent_42%,rgba(0,0,0,0.35)_100%)]" aria-hidden />
      <div className={`${inner} relative text-center`}>
        <div className="mx-auto mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-primary">
          <Sparkles className="h-3.5 w-3.5" />
          Sector 2 · Sector 3 · Sector 5
        </div>
        <p className="mx-auto mb-3 max-w-2xl text-lg font-semibold leading-snug text-white lg:max-w-3xl lg:text-xl xl:max-w-[40rem]">
          Îndreptare jante și echilibrare roți în Sector 2, Sector 3 și Sector 5.
        </p>
        <p className="mx-auto mb-6 max-w-2xl text-sm leading-relaxed text-white/88 sm:text-[15px] lg:max-w-3xl xl:max-w-[40rem]">
          Pantelimon, Colentina și Doamna Ghica în Sector 2, Dudești Pantelimon și Republica în Sector 3, plus Rahova și Sebastian în Sector 5 — poți suna pentru a obține indicații de orientare rapid către cea mai apropiată locație.
        </p>
        <div className="flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap">
          <Button
            asChild
            size="lg"
            className="h-14 min-w-[200px] bg-primary font-semibold text-primary-foreground shadow-[0_10px_40px_rgba(220,38,38,0.35)] transition-transform duration-300 hover:bg-primary/90"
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
            className="h-14 min-w-[200px] border-2 border-white/70 bg-white/10 font-semibold text-white backdrop-blur-sm transition-colors duration-300 hover:bg-white hover:text-zinc-900"
          >
            <Link href="/contact#locatii">
              <MapPin className="mr-2 h-5 w-5" />
              Vezi locațiile
            </Link>
          </Button>
          <Button
            asChild
            variant="secondary"
            size="lg"
            className="h-14 min-w-[200px] border border-white/20 bg-transparent font-semibold text-white transition-colors duration-300 hover:bg-white/10"
          >
            <Link href="/contact">Contact rapid</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}

function ImgFrame({
  className = "",
  children,
}: {
  className?: string
  children: ReactNode
}) {
  return (
    <div
      className={`relative overflow-hidden rounded-3xl border border-border/70 bg-muted/20 shadow-2xl ring-1 ring-black/[0.05] transition-shadow duration-300 hover:shadow-[0_24px_60px_-20px_rgba(0,0,0,0.18)] ${className}`}
    >
      {children}
    </div>
  )
}

/** Card explicație — icon accent, titlu opțional, mobil stivuit clar pe desktop 2 coloane în grid părinte */
function PremiumTextCard({
  icon: Icon,
  heading,
  children,
}: {
  icon: LucideIcon
  heading?: ReactNode
  children: ReactNode
}) {
  return (
    <Card className="group h-full rounded-2xl border-border/70 bg-card shadow-md ring-1 ring-black/[0.04] transition-all duration-300 hover:shadow-lg hover:ring-primary/12">
      <CardContent className="p-7 sm:p-8 lg:p-9">
        <div className="flex gap-4 sm:gap-5">
          <div
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-primary/[0.09] ring-1 ring-primary/25 transition-colors group-hover:bg-primary/[0.14]"
            aria-hidden
          >
            <Icon className="h-5 w-5 text-primary" strokeWidth={2} />
          </div>
          <div className="min-w-0 flex-1 space-y-4 break-words">
            {heading ? (
              <>
                <div>{heading}</div>
                <div className="text-[17px] leading-[1.72] text-foreground/92 sm:text-[1.05rem] [&_a]:font-semibold [&_a]:text-primary">{children}</div>
              </>
            ) : (
              <div className="text-[17px] leading-[1.72] text-foreground/92 sm:text-[1.05rem] [&_a]:font-semibold [&_a]:text-primary">{children}</div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export default function IndreptatJantePage() {
  return (
    <>
      <ServicePageSchema
        name="Îndreptare Jante"
        description="Servicii de îndreptat jante în București, Sector 2, Sector 3 și Sector 5."
        path="/indreptat-jante-bucuresti"
      />
      <link rel="preload" as="image" href={encodeURI(IJ.hero)} fetchPriority="high" />
      <Header />
      <main id="page-main" className="min-w-0 overflow-x-hidden bg-background">
        {/* Hero */}
        <section className="relative isolate min-h-[min(58vh,620px)] w-full overflow-hidden bg-zinc-950 lg:min-h-[min(72vh,760px)]">
          <div className="pointer-events-none absolute inset-0">
            <Image
              src={IJ.hero}
              alt="Hero îndreptat jante București — service roți și verificare jante după impact în Sector 2, Sector 3 și Sector 5"
              fill
              priority
              fetchPriority="high"
              sizes="100vw"
              className="scale-[1.02] object-cover object-[center_38%] sm:object-[center_34%] lg:object-[center_32%]"
            />
          </div>
          <div className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(ellipse_85%_60%_at_50%_45%,transparent_20%,rgba(0,0,0,0.55)_100%)]" aria-hidden />
          <div
            className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-black/65 via-black/42 to-black/78 lg:bg-[linear-gradient(105deg,rgba(0,0,0,0.72)_0%,rgba(0,0,0,0.38)_48%,rgba(0,0,0,0.26)_100%)]"
            aria-hidden
          />
          <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-black/55 via-transparent to-black/40" aria-hidden />

          <div className="relative z-[2] mx-auto flex min-h-[min(58vh,620px)] w-full max-w-5xl flex-col justify-center px-4 pb-16 pt-24 sm:px-6 lg:min-h-[min(72vh,760px)] lg:max-w-6xl lg:px-8 lg:pb-[5.25rem] lg:pt-28 xl:max-w-7xl xl:px-10">
            <div className="mb-5 inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] text-white shadow-lg backdrop-blur-md">
              <span className="size-2 animate-pulse rounded-full bg-primary shadow-[0_0_12px_rgba(220,38,38,0.85)]" />
              Service roți · Îndreptare jante
            </div>
            <h1 className="font-montserrat mb-8 max-w-4xl text-balance text-4xl font-bold leading-[1.06] tracking-tight text-white [text-shadow:0_4px_40px_rgba(0,0,0,0.55)] lg:mb-10 lg:text-5xl xl:mb-11 xl:text-[3.35rem]">
              Îndreptat Jante București Sector 2, Sector 3 și Sector 5
            </h1>
            <p className="mb-6 max-w-[40rem] text-lg leading-[1.82] tracking-[0.012em] text-white/94 [text-shadow:0_2px_22px_rgba(0,0,0,0.48)] sm:leading-[1.84] lg:mb-7 lg:max-w-[44rem] lg:text-xl lg:leading-[1.86] xl:max-w-[46rem] xl:leading-[1.88]">
              Ai simțit un „șoc” în volan după o groapă sau o bordură? Verificăm deformarea jantei, recomandăm îndreptarea acolo unde este sigur posibil și îți explicăm clar pașii următori — inclusiv{" "}
              <Link href="/echilibrat-roti-bucuresti" className="font-semibold text-white underline decoration-primary decoration-2 underline-offset-[5px] hover:text-primary">
                echilibrarea roților
              </Link>{" "}
              după reparație.
            </p>
            <CtaRow variant="dark" />
            <div className="mt-6 max-w-xl rounded-xl border border-white/12 bg-black/25 px-4 py-3 text-sm leading-relaxed text-white/88 backdrop-blur-md sm:mt-7 lg:mt-7">
              Pentru context complet despre întreținerea roților, vezi și serviciile de{" "}
              <Link href="/vulcanizare-auto-bucuresti" className="font-medium text-primary hover:text-primary/90">
                vulcanizare București
              </Link>
              ,{" "}
              <Link href="/schimb-anvelope-bucuresti" className="font-medium text-primary hover:text-primary/90">
                schimb anvelope
              </Link>
              ,{" "}
              <Link href="/reparatii-pana-bucuresti" className="font-medium text-primary hover:text-primary/90">
                reparații pană
              </Link>
              ,{" "}
              <Link href="/echilibrat-roti-bucuresti" className="font-medium text-primary hover:text-primary/90">
                echilibrare roți
              </Link>{" "}
              și{" "}
              <Link href="/hotel-anvelope-bucuresti" className="font-medium text-primary hover:text-primary/90">
                hotel anvelope București
              </Link>
              .
            </div>
          </div>
        </section>

        {/* Quick cards overlap */}
        <section className="relative z-10 -mt-10 border-x border-t border-border/60 bg-gradient-to-b from-background via-background to-muted/25 px-4 pb-14 pt-12 shadow-[0_-24px_70px_-28px_rgba(0,0,0,0.14)] sm:px-6 lg:-mt-14 lg:rounded-t-[2rem] lg:pb-20 lg:pt-16">
          <div className="mx-auto w-full max-w-5xl lg:max-w-6xl xl:max-w-7xl">
            <div className="mb-10 text-center lg:mb-12">
              <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-primary">La primul semn</p>
              <h2 className="font-montserrat text-balance text-2xl font-bold text-foreground lg:text-3xl">
                Diagnostic clar · recomandări oneste · soluții pentru roți
              </h2>
            </div>
            <div className="mb-10 grid gap-4 sm:grid-cols-3 lg:grid-cols-3">
              {[
                { n: "4", l: "Locații active", d: "Sector 2, Sector 3 și Sector 5" },
                { n: "07–21:30", l: "Program principal", d: "Variante pe locație" },
                { n: "Rapid", l: "Intrare în lucru", d: "După evaluare la fața locului" },
              ].map((s) => (
                <Card
                  key={s.l}
                  className="border-border/70 bg-card text-center shadow-sm ring-1 ring-black/[0.03] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
                >
                  <CardContent className="p-5">
                    <p className="font-montserrat text-2xl font-bold text-primary">{s.n}</p>
                    <p className="mt-1 font-semibold text-foreground">{s.l}</p>
                    <p className="mt-1 text-sm text-foreground/80">{s.d}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              <Card className="group border-border/70 bg-card/95 shadow-md ring-1 ring-black/[0.04] transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:ring-primary/15">
                <CardContent className="flex gap-4 p-6">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary/12 ring-1 ring-primary/25 transition-colors group-hover:bg-primary/18">
                    <AlertTriangle className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-montserrat mb-2 font-semibold text-card-foreground">Simptome jantă îndoită</h3>
                    <p className="text-sm leading-relaxed text-foreground/85">
                      „Bătaie” la viteze mai mari, zgomot nou la rulare sau direcție mai „grea” după impact.
                    </p>
                  </div>
                </CardContent>
              </Card>
              <Card className="group border-border/70 bg-card/95 shadow-md ring-1 ring-black/[0.04] transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:ring-primary/15">
                <CardContent className="flex gap-4 p-6">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary/12 ring-1 ring-primary/25 transition-colors group-hover:bg-primary/18">
                    <Gauge className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-montserrat mb-2 font-semibold text-card-foreground">Când verifici roata</h3>
                    <p className="text-sm leading-relaxed text-foreground/85">
                      După lovituri puternice în Strada Triunghiului / Rahova sau artere aglomerate din Pantelimon și Republica.
                    </p>
                  </div>
                </CardContent>
              </Card>
              <Card className="group border-border/70 bg-card/95 shadow-md ring-1 ring-black/[0.04] transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:ring-primary/15">
                <CardContent className="flex gap-4 p-6">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary/12 ring-1 ring-primary/25 transition-colors group-hover:bg-primary/18">
                    <ShieldCheck className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-montserrat mb-2 font-semibold text-card-foreground">Risc dacă amâni</h3>
                    <p className="text-sm leading-relaxed text-foreground/85">
                      Uzură anvelope, pierderi de aer și solicitare mărită la direcție și amortizoare.
                    </p>
                  </div>
                </CardContent>
              </Card>
              <Card className="group border-border/70 bg-card/95 shadow-md ring-1 ring-black/[0.04] transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:ring-primary/15">
                <CardContent className="flex gap-4 p-6">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary/12 ring-1 ring-primary/25 transition-colors group-hover:bg-primary/18">
                    <Wrench className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-montserrat mb-2 font-semibold text-card-foreground">După îndreptare</h3>
                    <p className="text-sm leading-relaxed text-foreground/85">
                      Echilibrarea roții normalizează comportamentul dinamic și ajută la confort pe drum lung.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
            <div className="mt-12 flex justify-center">
              <Button
                asChild
                variant="outline"
                size="lg"
                className="h-12 border-2 border-primary/30 px-6 font-semibold shadow-sm transition-all duration-300 hover:border-primary/50 hover:bg-primary/5"
              >
                <Link href="/contact">
                  Verifică cea mai apropiată vulcanizare <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Visual band */}
        <section className={`${sec} bg-muted/30`}>
          <div className={inner}>
            <ImgFrame className="aspect-[21/9] min-h-[220px] max-md:aspect-[16/11]">
              <Image
                src={IJ.jantaIndoita}
                alt="Jantă auto îndoită sau solicitată după groapă sau bordură — diagnostic îndreptare jante București"
                fill
                sizes="(max-width: 1024px) 100vw, min(1280px, 92vw)"
                loading="lazy"
                className="object-cover object-[center_40%]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-background/40 via-transparent to-transparent" aria-hidden />
            </ImgFrame>
          </div>
        </section>

        {/* Serviciu profesional */}
        <section className={`${sec} bg-background`}>
          <div className={inner}>
            <h2 className={`${h2} mx-auto w-full`}>
              Serviciu profesional pentru jante îndoite, vibrații și roți dezechilibrate
            </h2>
            <div className={contentGrid}>
              <p className={read}>
                În București, dinamica traficului și starea carosabilului fac ca problema jantelor deformate să fie mai frecventă decât pare la prima vedere. Un impact lateral cu o bordură joasă sau intrarea violentă într-o groapă pot schimba geometria cercului de rulare al jantei. În continuare, simptomele pot fi discrete la viteze mici și evidente abia pe drum drept sau la depășiri. În punctele noastre de lucru din Sector 2, Sector 3 și Sector 5 abordăm comprehensiv „pachetul roată”: inspecție vizuală și practică, recomandări pentru îndreptare acolo unde este sigur, orientare spre înlocuire când reparația nu mai este responsabilă și recomandări pentru{" "}
                <Link href="/echilibrat-roti-bucuresti" className="font-semibold text-primary underline-offset-4 hover:underline">
                  echilibrarea roților
                </Link>
                , care este parte din întreținerea corectă după intervenție.
              </p>
              <p className={read}>
                Pagina aceasta este gândită ca ghid practic pentru șoferii din zone precum Pantelimon, Colentina, Doamna Ghica, Dudești, Republica, Rahova sau Sebastian: înțelegi mai repede ce se întâmplă cu mașina ta, ce semne merită urmărite și de ce o verificare timpurie poate reduce costurile totale (anvelope, direcție, confort). Pentru drumuri zilnice și pentru familii care își folosesc autoturismul în mod intens, confortul în volan nu este un moft — este un indicator de siguranță.
              </p>
            </div>
            <div className="mx-auto mt-10 w-full">
              <MiniConversionStrip
                kicker="Verificare rapidă"
                title="Ai vibrații în volan? Verifică rapid jantele."
                buttonHref="tel:0729088920"
                buttonLabel="Sună pentru diagnostic"
              />
            </div>
            <div className="mx-auto mt-10 w-full">
              <CtaRow />
            </div>
          </div>
        </section>

        <SectionDivider />

        {/* Când este necesară */}
        <section className={`${sec} bg-muted/35`}>
          <div className={inner}>
            <h2 className={`${h2} mx-auto w-full`}>Când este necesară îndreptarea jantelor?</h2>
            <div className={contentGrid}>
              <p className={read}>
                Îndreptarea devine subiect serios atunci când există dovezi clare ale deformării: vibrații care apar după un incident rutier, pierderi de aer care revin chiar și după montaj corect sau uzură neuniformă vizibilă pe profilul anvelopei. În unele cazuri, deformarea este suficient de mică încât să nu observe imediat oricine, dar suficient de mare încât să modifice modul în care anvelopa „muncește” pe asfalt. În București, accelerarea și frânarea frecventă, combinată cu denivelări, amplifică efectele mecanice asupra roții.
              </p>
              <p className={read}>
                În paralel, dacă ai venit recent pentru{" "}
                <Link href="/vulcanizare-auto-bucuresti" className="font-semibold text-primary underline-offset-4 hover:underline">
                  vulcanizare
                </Link>{" "}
                sau lucrări la anvelope, este util să menționezi tehnicianului orice impact recent. Uneori clientul descrie perfect contextul — „am luat o groapă pe pantă la Pantelimon” sau „am agățat o bordură în zona Rahova” — iar asta grăbește diagnosticul și reduce probabilitatea de a confunda problema cu alt CV articulație sau rulment.
              </p>
            </div>
          </div>
        </section>

        {/* Semne — imagine stânga */}
        <section className={`${sec} bg-background`}>
          <div className={inner}>
            <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
              <ImgFrame className="aspect-[4/3] lg:order-1">
                <Image
                  src={IJ.aparat}
                  alt="Aparat și echipament pentru îndreptat jante în service auto București"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  loading="lazy"
                  className="object-cover"
                />
              </ImgFrame>
              <div className="lg:order-2">
                <h2 className={`${h2} border-none pl-0`}>Semne că jantele pot fi deformate după impact</h2>
                <ul className="mt-6 space-y-3 rounded-2xl border border-border/70 bg-card/80 p-6 text-[17px] leading-[1.72] text-foreground/92 shadow-inner ring-1 ring-black/[0.03]">
                  <li className="flex gap-3">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                    Vibrație periodică care apare și dispare în funcție de viteză.
                  </li>
                  <li className="flex gap-3">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                    Zgomot nou, diferit de zgomotul uzual de ruliu pe macadam.
                  </li>
                  <li className="flex gap-3">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                    Dificultate subtilă la menținerea direcției pe linie dreaptă.
                  </li>
                  <li className="flex gap-3">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                    Anvelopă care pare „balansată”, dar vibrează în continuare după echilibrare.
                  </li>
                </ul>
                <p className={`${read} mt-6`}>
                  Aceste semne nu înseamnă automat jantă îndoită — dar sunt suficient de relevante pentru o evaluare la service. Găsește{" "}
                  <Link href="/contact#locatii" className="font-semibold text-primary underline-offset-4 hover:underline">
                    cea mai apropiată vulcanizare
                  </Link>{" "}
                  pentru a identifica rapid cel mai apropiat punct de lucru.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Vibrații volan */}
        <section className={`${sec} bg-muted/35`}>
          <div className={inner}>
            <h2 className={`${h2} mx-auto w-full`}>
              Vibrații în volan la viteze mari? Jantele pot fi cauza
            </h2>
            <div className={contentGrid}>
              <p className={read}>
                La viteze mai mari, imperfecțiunile se amplifică: o mică lipsă de rotunditate sau o deformare locală poate traduce mișcarea rotativă într-o oscilație transmisă către volan. În traficul din București, unde intrările pe ring sau pasaje sunt des folosite pentru ritm mai ridicat, simptomul devine vizibil exact acolo unde stabilitatea contează cel mai mult. Este important să nu tratăm volanul „care vibrează puțin” ca pe un detaliu estetic: uneori este primul semn că energia impactului s-a transmis în lanțul roată–anvelopă–directă.
              </p>
              <p className={read}>
                În diagnostic diferențiem între un comportament care seamănă cu dezechilibrul simplu și un pattern mai „dur”, care persistă după montaj corect și după echilibrare. În al doilea caz, investigarea jantei urcă rapid în listă. Pentru întreținerea generală a vehiculului și pentru depozitarea sezonieră, mulți clienți combină vizita cu informații despre{" "}
                <Link href="/hotel-anvelope-bucuresti" className="font-semibold text-primary underline-offset-4 hover:underline">
                  hotel anvelope București
                </Link>
                , astfel încât să rezolve într-o singură oprire mai multe nevoi practice.
              </p>
            </div>
            <div className="mx-auto mt-10 w-full">
              <MiniConversionStrip
                kicker="După bordură sau groapă"
                title="Lovitură în bordură? Programează o verificare."
                buttonHref="/contact"
                buttonLabel="Contact rapid"
              />
            </div>
          </div>
        </section>

        {/* Gropile */}
        <section className={`${sec} bg-background`}>
          <div className={inner}>
            <h2 className={`${h2} mx-auto w-full`}>Probleme frecvente cauzate de gropile din București</h2>
            <div className={contentGrid}>
              <p className={read}>
                Groapa nu este doar un inconvenient — este un eveniment mecanic scurt și intens. Roata întâlnește obstacolul, suspensia comprimă rapid, iar janta poate primi o solicitare peste limitele pentru care a fost proiectată uzura obișnuită. În zone cu lucrări sau cu strat rutier denivelat, repetarea micilor impacturi produce uzură cumulativă: nu întotdeauna „explozivă”, dar suficientă pentru a scoate vehiculul din parametrii optimi.
              </p>
              <div className="flex flex-col gap-6">
                <p className={read}>
                  În oraș, experiența diferă în funcție de cartier: arterele din zona Pantelimon și accesul spre Republica au caracteristici diferite față de drumurile mai înguste din Colentina sau față de fluxul din Rahova și Sebastian. Important este că, indiferent de zonă, după un impact puternic merită verificată presiunea și, dacă simți schimbări la rulare, merită o inspectare completă a roții.
                </p>
                <div className="flex gap-4 rounded-2xl border border-amber-500/35 bg-amber-500/[0.08] p-5 ring-1 ring-amber-500/15">
                  <AlertTriangle className="mt-0.5 h-6 w-6 shrink-0 text-amber-700 dark:text-amber-400" />
                  <p className="text-[15px] leading-relaxed text-foreground/92">
                    <span className="font-semibold text-foreground">Atenție la traseele din:</span> Pantelimon, Republica,{" "}
                    <span className="whitespace-nowrap">Doamna Ghica–Colentina</span>, Dudești și Rahova — viteza mică nu exclude deformarea jantei după impact.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <MidDarkCtaBand />

        {/* După lovire + imagine */}
        <section className={`${sec} bg-muted/35`}>
          <div className={inner}>
            <h2 className={`${h2} mx-auto w-full`}>Îndreptat jante după lovirea unei gropi sau borduri</h2>
            <div className="mx-auto mt-6 w-full">
              <PremiumTextCard icon={Wrench}>
                <p className="max-w-none">
                  După impact, clientul cel mai bine informat este cel care notează viteza aproximativă, locul și cum a „lovit” roata (lovitură frontală vs laterală). Aceste detalii ajută la înțelegerea tipului de solicitare suferită de jantă. În unele situații, urmele sunt vizibile imediat (zgârieturi adânce sau deformare vizibilă), în altele problema apare combinat cu pierderi lente de aer sau cu comportament instabil pe accelerări lungi.
                </p>
              </PremiumTextCard>
            </div>
            <div className="mx-auto mt-12 w-full">
              <ImgFrame className="aspect-[2/1] max-lg:aspect-[16/11]">
                <Image
                  src={IJ.aliaj}
                  alt="Îndreptare jantă aliaj București — intervenție după deformare la groapă sau impact lateral"
                  fill
                  sizes="(max-width: 1024px) 100vw, min(1280px, 92vw)"
                  loading="lazy"
                  className="object-cover object-[center_45%]"
                />
              </ImgFrame>
            </div>
          </div>
        </section>

        {/* Aliaj + Tablă — două carduri */}
        <section className={`${sec} bg-background`}>
          <div className={inner}>
            <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">
              <Card className="border-border/70 bg-card shadow-md ring-1 ring-black/[0.04] transition-all duration-300 hover:shadow-lg">
                <CardContent className="space-y-4 p-7">
                  <h2 className={`${h2} mb-0 border-none pl-0`}>Îndreptat jante aliaj București</h2>
                  <p className={read}>
                    Jantele din aliaj sunt populare pentru estetică și pentru comportament termic în condusul zilnic, dar sunt și mai sensibile la lovituri violente decât multe variante clasice de tablă. În practică, nu există o regulă universală „aliajul mereu se repară” sau „aliajul nu trebuie atins”: totul ține de gravitate, zonă afectată și istoricul jantei. În București, unde alternăm porțiuni rapide cu zone cu obstacole și denivelări, întâlnim toată plaja de cazuri: de la deformări minore care permit intervenție controlată până la situații în care înlocuirea este recomandarea sinceră.
                  </p>
                </CardContent>
              </Card>
              <Card className="border-border/70 bg-card shadow-md ring-1 ring-black/[0.04] transition-all duration-300 hover:shadow-lg">
                <CardContent className="space-y-4 p-7">
                  <h2 className={`${h2} mb-0 border-none pl-0`}>Îndreptat jante tablă pentru autoturisme și SUV-uri</h2>
                  <p className={read}>
                    Tabla poate fi mai tolerantă în unele scenarii și mai rigidă în altele, în funcție de dimensiunea roții și de profilul anvelopei. SUV-urile adaugă masă și adesea adaugă și cerințe pentru stabilitate la rulare; astfel, simptomele pot fi amplificate chiar dacă deformarea pare mică. În aceeași familie de vehicule, autoutilitarele folosite zilnic în sarcină maximă sunt și ele vulnerabile la deformări „din oboseală” dacă drumul este dur și viteza nu este adaptată.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Diferența dezechilibru */}
        <section className={`${sec} bg-muted/35`}>
          <div className={inner}>
            <h2 className={`${h2} mx-auto w-full`}>Diferența dintre o jantă dezechilibrată și una îndoită</h2>
            <div className="mx-auto mt-8 grid w-full gap-8 lg:grid-cols-2 lg:gap-10 xl:gap-12">
              <PremiumTextCard icon={Gauge}>
                <p className="max-w-none">
                  Dezechilibrul este o problemă de masă repartizată pe circumferința roții și se corectează prin plăcuțe și proces de echilibrare pe aparat. Deformația jantei înseamnă că forma geometrică nu mai este rotundă în sens tehnic. Important este că simptomele se pot suprapune: un client poate crede că „nu s-a echilibrat bine”, când de fapt problema structurală a jantei produce un tipar de vibrație care nu se rezolvă complet doar cu plăcuțe noi.
                </p>
              </PremiumTextCard>
              <PremiumTextCard icon={Info}>
                <p className="max-w-none">
                  De aceea este util să poți discuta deschis cu tehnicianul și să îți amintești dacă recent ai trecut printr-un impact semnificativ. Pentru lucrarile anexă legate de întreținerea roților, mulți clienți revin periodic și pentru{" "}
                  <Link href="/vulcanizare-auto-bucuresti" className="font-semibold text-primary underline-offset-4 hover:underline">
                    servicii de vulcanizare în București
                  </Link>
                  , unde verificările pot fi coroborate cu observații la montaj.
                </p>
              </PremiumTextCard>
            </div>
            <div className="mx-auto mt-10 flex w-full gap-4 rounded-2xl border border-border bg-card p-5 shadow-sm ring-1 ring-black/[0.03]">
              <Info className="mt-0.5 h-6 w-6 shrink-0 text-primary" />
              <p className="text-[15px] leading-relaxed text-foreground/92">
                În <span className="font-semibold text-foreground">Sector 2</span>,{" "}
                <span className="font-semibold text-foreground">Sector 3</span> și{" "}
                <span className="font-semibold text-foreground">Sector 5</span>, diagnosticul corect (dezechilibru vs jantă solicitată) îți poate economisi timp și repetarea vizitelor în service.
              </p>
            </div>
          </div>
        </section>

        {/* Pierdere aer + Direcție */}
        <section className={`${sec} bg-background`}>
          <div className={inner}>
            <div className="grid gap-8 lg:grid-cols-2 lg:gap-10 xl:gap-12">
              <PremiumTextCard
                icon={Droplets}
                heading={<h2 className={`${h2} mb-0 border-none pl-0`}>De ce apare pierderea lentă de aer la roți?</h2>}
              >
                <p className="max-w-none">
                  Pierderea lentă este uneori „silentioasă”: presiunea scade treptat și observi abia după câteva zile sau după un mesaj TPMS. În zona de contact dintre anvelopă și jantă, imperfecțiuni fine pot crește riscul unei etanșări incomplete. După impacturi, merită verificat și valva, și zona talonului, și istoricul montajelor.
                </p>
              </PremiumTextCard>
              <PremiumTextCard
                icon={ShieldCheck}
                heading={<h2 className={`${h2} mb-0 border-none pl-0`}>Cum afectează o jantă strâmbă anvelopa și direcția mașinii</h2>}
              >
                <p className="max-w-none">
                  Anvelopa este proiectată să lucreze uniform pe o suprafață de sprijin stabilă. Dacă janta nu mai susține uniform acea geometrie, apar zone care încarcă mai mult profilul — uzură în „șerpătură”, uzură pe umăr sau uzură localizată. În timp, asta nu este doar cost la schimbarea pneului: este și un semnal că direcția și stabilitatea în viraje au fost compromise incremental.
                </p>
              </PremiumTextCard>
            </div>
          </div>
        </section>

        {/* Sector 2 — text | imagine */}
        <section className={`${sec} bg-muted/35`}>
          <div className={inner}>
            <div className="grid items-start gap-10 rounded-3xl border border-border/60 bg-card/50 p-6 shadow-sm ring-1 ring-black/[0.03] lg:grid-cols-2 lg:gap-12 lg:p-10">
              <div className="space-y-5">
                <h2 className={`${h2} border-none pl-0`}>Îndreptat jante Sector 2 București</h2>
                <p className={read}>
                  În Sector 2 avem puncte de lucru cu acces rapid din mai multe cartiere și arteriale importante. Dacă locuiești sau lucrezi aproape de zone intense precum Pantelimon sau Colentina, este util să ai un reper stabil pentru verificări scurte și pentru lucrări care nu îți ocupă o zi întreagă.
                </p>
                <h3 className={h3}>Vulcanizare Pantelimon</h3>
                <p className={read}>
                  Pentru traficul din zonă și pentru drumurile cu accelerări frecvente, verificarea după impact este un obicei bun. Poți combina vizita cu întrebări despre presiuni și despre starea anvelopelor în context urban.
                </p>
                <h3 className={h3}>Vulcanizare Doamna Ghica - Colentina</h3>
                <p className={read}>
                  Zona aduce des curse scurte și redeschideri de gaz foarte dese — exact tipul de utilizare unde confortul în volan devine rapid observabil dacă roata nu este în parametri.
                </p>
              </div>
              <div className="lg:sticky lg:top-28">
                <ImgFrame className="aspect-[4/3]">
                  <Image
                    src={IJ.jantaIndoita}
                    alt="Verificare roată și jantă în Sector 2 București — Pantelimon, Colentina; Sector 3 — Republica"
                    fill
                    sizes="(max-width: 1024px) 100vw, 45vw"
                    loading="lazy"
                    className="object-cover"
                  />
                </ImgFrame>
              </div>
            </div>
          </div>
        </section>

        {/* Sector 3 */}
        <section className={`${sec} bg-background`}>
          <div className={inner}>
            <div className="space-y-5">
              <h2 className={`${h2} border-none pl-0`}>Îndreptat jante Sector 3 București</h2>
              <h3 className={h3}>Vulcanizare Dudești Pantelimon - Republica · Sector 3</h3>
              <p className={read}>
                Direcția spre Republica și zone adiacente poate include segmente cu viteze mai mari între intersecții; dacă simți puls în volan abia peste 90–100 km/h, merită discutat un diagnostic complet al roții.
              </p>
            </div>
          </div>
        </section>

        {/* Sector 5 — imagine stânga */}
        <section className={`${sec} bg-background`}>
          <div className={inner}>
            <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
              <ImgFrame className="aspect-[4/3] lg:order-1">
                <Image
                  src={IJ.aparat}
                  alt="Lucrări și verificări roți în București — Rahova, Sebastian, Sector 5"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  loading="lazy"
                  className="object-cover object-[center_42%]"
                />
              </ImgFrame>
              <div className="lg:order-2">
                <h2 className={`${h2} border-none pl-0`}>Îndreptat jante Sector 5 București</h2>
                <h3 className={`${h3} mt-6`}>Vulcanizare Rahova</h3>
                <p className={`${read} mt-3`}>
                  În Sector 5, Rahova și împrejurimi precum Sebastian sau zona Strada Triunghiului sunt exemple clasice de trafic mixt: livrări, linii de tramvai, porțiuni înguste și locuri unde bordura apare „din neatânzare”. Pentru șoferii din zonă, verificarea rapidă după un incident este adesea diferența dintre o reparație limitată și o problemă extinsă la direcție sau amortizoare.
                </p>
              </div>
            </div>
            <div className="mx-auto mt-10 w-full">
              <MiniConversionStrip
                kicker="Pregătire drum lung"
                title="Îndreptare jante și echilibrare roți în Sector 2, Sector 3 și Sector 5."
                buttonHref="tel:0729088920"
                buttonLabel="Sună acum"
              />
            </div>
            <div className="mx-auto mt-8 w-full">
              <CtaRow />
            </div>
          </div>
        </section>

        {/* Verificare + Proces */}
        <section className={`${sec} bg-muted/35`}>
          <div className={inner}>
            <h2 className={`${h2} mx-auto w-full`}>Cum se verifică deformarea unei jante?</h2>
            <div className="mx-auto mt-6 w-full">
              <PremiumTextCard icon={Gauge}>
                <p className="max-w-none">
                  În activitatea din service, verificarea începe cu observație atentă: urme de lovitură, deformări vizibile, regularitate la rotire și correlarea cu simptomele descrise de client. În funcție de scenariu, pot intra în discuție și alte verificări complementare legate de montaj și presiune. Important pentru client este să știe că diagnosticul bun nu înseamnă „încercăm oricum”; înseamnă că stabilim dacă intervenția este sigură și durabilă.
                </p>
              </PremiumTextCard>
            </div>
            <div className="mx-auto mt-12 w-full">
              <h2 className={h2}>Procesul de îndreptare a jantelor pas cu pas</h2>
              <ol className="mt-6 list-decimal space-y-4 rounded-2xl border border-border/70 bg-card p-6 pl-9 text-[17px] leading-[1.72] text-foreground/92 shadow-inner ring-1 ring-black/[0.03] marker:font-semibold marker:text-primary">
                <li className="pl-2">
                  Primirea simptomelor și istoricului impactului (viteză, loc, roată suspectă).
                </li>
                <li className="pl-2">
                  Inspecție vizuală și evaluare pentru fisuri sau zone cu risc ridicat.
                </li>
                <li className="pl-2">
                  Decizie tehnică: îndreptare posibilă vs recomandare înlocuire.
                </li>
                <li className="pl-2">
                  După reparație (unde este cazul): montaj corect, presiuni și recomandare pentru echilibrare.
                </li>
                <li className="pl-2">
                  Test practic al feedback-ului: compararea senzației înainte și după (în limite sigure).
                </li>
              </ol>
            </div>
          </div>
        </section>

        {/* Reparație / echilibra */}
        <section className={`${sec} bg-background`}>
          <div className={inner}>
            <div className="mx-auto grid w-full gap-10 lg:grid-cols-2 lg:gap-12 xl:gap-14">
              <PremiumTextCard
                icon={AlertTriangle}
                heading={<h2 className={`${h2} mb-0 border-none pl-0`}>Când nu mai poate fi reparată o jantă?</h2>}
              >
                <p className="max-w-none">
                  Există momente în care înlocuirea este singura variantă responsabilă: fisură adâncă, zonă critică afectată structural, istoric de reparații eșuate sau solicitări repetate care au slăbit materialul. În aceste situații, transparența este esențială — mai bine schimbăm decât să creăm un fals sentiment de siguranță.
                </p>
              </PremiumTextCard>
              <PremiumTextCard
                icon={Gauge}
                heading={<h2 className={`${h2} mb-0 border-none pl-0`}>Îndreptare jante și echilibrare roți</h2>}
              >
                <p className="max-w-none">
                  Cele două subiecte merg des în aceeași conversație pentru că ambele influențează confortul și uzura. Îndreptarea încearcă să restabilească geometria jantei; echilibrarea corectează masa rotativă a ansamblului roată–anvelopă în montajul curent. Pentru mulți clienți din București, vizita pentru problemă de jantă se termină cu o recomandare clară de echilibrare și cu verificări care completează tabloul general al mașinii.
                </p>
              </PremiumTextCard>
            </div>
            <div className="mx-auto mt-10 w-full lg:mt-12">
              <PremiumTextCard
                icon={Gauge}
                heading={<h2 className={`${h2} mb-0 border-none pl-0`}>De ce este recomandată echilibrarea după îndreptarea jantei?</h2>}
              >
                <p className="max-w-none">
                  După orice intervenție care modifică forma jantei sau după demontări repetate, distribuția maselor poate să nu mai corespundă stării anterioare. Echilibrarea ajută la eliminarea vibrațiilor reziduale și poate proteja rulmentul și direcția de solicitări periodice inutile. Este una dintre cele mai bune investiții mici în confort după o reparație mare la roată.
                </p>
              </PremiumTextCard>
            </div>
          </div>
        </section>

        {/* Imagine wide */}
        <section className={`${sec} bg-muted/35`}>
          <div className={inner}>
            <ImgFrame className="mx-auto aspect-[21/10] w-full max-w-[52rem] max-lg:aspect-[16/11] lg:max-w-none">
              <Image
                src={IJ.jantaIndoita}
                alt="Flux service roți București — îndreptare jante și verificare înainte de echilibrare"
                fill
                sizes="(max-width: 1024px) 100vw, min(1280px, 92vw)"
                loading="lazy"
                className="object-cover object-[center_38%]"
              />
            </ImgFrame>
          </div>
        </section>

        {/* SUV + avantaje + riscuri */}
        <section className={`${sec} bg-background`}>
          <div className={inner}>
            <div className="mx-auto flex w-full flex-col gap-10 lg:gap-12">
              <PremiumTextCard
                icon={Gauge}
                heading={<h2 className={`${h2} mb-0 border-none pl-0`}>Îndreptat jante pentru mașini de oraș, SUV și autoutilitare</h2>}
              >
                <p className="max-w-none">
                  În oraș, profilul anvelopei joacă un rol enorm: un profil mai jos poate transmite mai direct loviturile către jantă. SUV-urile au masă și adesea dimensiuni mari ale roții, ceea ce schimbă dinamic fenomenul de vibrație. Autoutilitarele, încărcate constant, pot scoate în evidență probleme mai devreme dacă drumul este dur. În toate cazurile, recomandarea noastră practică este aceeași: nu ignora volanul care „vorbește” diferit după un incident.
                </p>
              </PremiumTextCard>
              <div className="grid gap-8 lg:grid-cols-2 lg:gap-10 xl:gap-12">
                <PremiumTextCard
                  icon={Sparkles}
                  heading={<h2 className={`${h2} mb-0 border-none pl-0`}>Avantajele verificării rapide după impact</h2>}
                >
                  <p className="max-w-none">
                    Cu cât adresezi problema mai devreme, cu atât scade probabilitatea unei uzuri „în lanț”: anvelopă degradată, geometrie afectată indirect și confort pierdut permanent în rutina zilnică. În București, unde timpul este o resursă, o verificare scurtă într-un punct de lucru apropiat poate înlocui zile întregi de încercări și presupuneri greșite.
                  </p>
                </PremiumTextCard>
                <PremiumTextCard
                  icon={AlertTriangle}
                  heading={<h2 className={`${h2} mb-0 border-none pl-0`}>Ce riști dacă circuli cu jante îndoite?</h2>}
                >
                  <p className="max-w-none">
                    Pe termen scurt: confort redus și direcție mai solicitată. Pe termen lung: costuri mai mari la anvelope și componente de direcție, plus un profil de risc mai mare în situații limită (ploaie, frânare puternică, evitări bruște). În oraș, aceste situații apar mai des decât credem, tocmai din densitatea traficului și din numărul mare de decizii pe secundă.
                  </p>
                </PremiumTextCard>
              </div>
            </div>
          </div>
        </section>

        {/* Uzura + vibrații schimb */}
        <section className={`${sec} bg-muted/35`}>
          <div className={inner}>
            <div className="mx-auto grid w-full gap-10 lg:grid-cols-2 lg:gap-12 xl:gap-14">
              <PremiumTextCard
                icon={Wrench}
                heading={<h2 className={`${h2} mb-0 border-none pl-0`}>Uzura anvelopelor cauzată de jante deformate</h2>}
              >
                <p className="max-w-none">
                  Uzura neuniformă este mesajul anvelopei că ceva nu este rotund sau nu este stabil în montaj. Uneori clientul observă abia la schimbul următor — și atunci costul este deja plătit în kilometri pierduți din viața utilă a pneului. Din perspectivă economică, corectarea timpurie a jantei poate fi mai ieftină decât înlocuirea prematură a anvelopei și decât repetarea operațiunilor de echilibrare fără efect durabil.
                </p>
              </PremiumTextCard>
              <PremiumTextCard
                icon={Info}
                heading={<h2 className={`${h2} mb-0 border-none pl-0`}>Cum pot apărea vibrațiile după schimbul de anvelope?</h2>}
              >
                <p className="max-w-none">
                  Schimbul de anvelope este momentul în care mulți oameni își „recalibrează” percepția asupra mașinii: montaj nou, presiuni resetate, poate și rotițe mutate între axe. Dacă există deja o deformare subtilă a jantei, ea poate deveni mai vizibilă tocmai pentru că ansamblul s-a demontat și remontat. De aceea este util să menționezi tehnicianului istoricul recent de incident rutier.
                </p>
              </PremiumTextCard>
            </div>
          </div>
        </section>

        {/* Service Roți + zone + programare */}
        <section className={`${sec} bg-background`}>
          <div className={inner}>
            <div className="mx-auto flex w-full flex-col gap-10 lg:gap-12">
              <div className="grid gap-8 lg:grid-cols-2 lg:gap-10 xl:gap-12">
                <PremiumTextCard
                  icon={ShieldCheck}
                  heading={<h2 className={`${h2} mb-0 border-none pl-0`}>Service Roți - Vulcanizare și îndreptat jante în București</h2>}
                >
                  <p className="max-w-none">
                    În familia noastră de servicii, întreținerea roții este tratată holistic: de la diagnostic și recomandări practice până la lucrări complementare care îți mențin mașina pregătită pentru oraș și pentru drum lung.
                  </p>
                </PremiumTextCard>
                <PremiumTextCard
                  icon={Phone}
                  heading={<h2 className={`${h2} mb-0 border-none pl-0`}>Programare rapidă pentru îndreptat jante în București</h2>}
                >
                  <p className="max-w-none">
                    Poți suna rapid pentru orientare și timpi estimați sau poți veni direct la locație — în intervale aglomerate un apel scurt ajută la organizare. Dacă ai dubii între simptomele „clasice” ale dezechilibrului și semnele unei jante deformate, descrie-le pe scurt: tehnicienii cunosc foarte bine tiparele locale ale traficului și pot ghida conversația spre un diagnostic eficient.
                  </p>
                </PremiumTextCard>
              </div>
              <div className="rounded-2xl border border-primary/20 bg-gradient-to-br from-primary/[0.06] to-muted/30 p-7 shadow-md ring-1 ring-black/[0.04] sm:p-8 lg:p-9">
                <div className="flex gap-4 sm:gap-5">
                  <div
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-primary/[0.12] ring-1 ring-primary/25"
                    aria-hidden
                  >
                    <MapPin className="h-5 w-5 text-primary" strokeWidth={2} />
                  </div>
                  <div className="min-w-0 flex-1 space-y-4">
                    <h2 className={`${h2} mb-0 border-none pl-0`}>Zone deservite în Sector 2, Sector 3 și Sector 5</h2>
                    <p className="max-w-none text-[17px] leading-[1.72] text-foreground/92 sm:text-[1.05rem]">
                      Acoperim practic necesitățile pentru șoferii din Pantelimon, Colentina, Doamna Ghica, Dudești, Republica, Rahova, Sebastian și vecinătăți, cu puncte de lucru poziționate pentru acces rezonabil din București. Indiferent dacă vii pentru o verificare rapidă sau pentru un set mai complex de operațiuni, ideea rămâne aceeași: comunicare clară, recomandări realiste și accent pe siguranță.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="mx-auto mt-12 w-full">
              <CtaRow />
            </div>
          </div>
        </section>

        <IndreptatJanteFaq />

        {/* Final CTA */}
        <section className="relative overflow-hidden border-t border-white/10 bg-primary py-10 text-primary-foreground lg:py-11">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_55%_at_50%_-10%,rgba(255,255,255,0.18),transparent_55%)]" aria-hidden />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 to-transparent" aria-hidden />
          <div className={`${inner} relative text-center`}>
            <h2 className="font-montserrat mx-auto mb-3 max-w-2xl text-2xl font-bold tracking-tight sm:text-[1.65rem] lg:max-w-3xl lg:text-3xl xl:max-w-4xl">
              Ai dubii după o lovitură la roată?
            </h2>
            <p className="mx-auto mb-7 max-w-xl text-sm leading-relaxed text-primary-foreground/92 sm:text-base lg:max-w-2xl xl:max-w-[42rem]">
              Sună acum și întreabă direct — îți indicăm cel mai apropiat punct de lucru și pașii recomandați înainte de drum lung.
            </p>
            <div className="flex flex-col items-center justify-center gap-2.5 sm:flex-row sm:flex-wrap">
              <Button
                asChild
                size="lg"
                className="h-12 min-w-[200px] bg-secondary px-6 font-semibold text-secondary-foreground shadow-lg ring-2 ring-white/15 transition-transform duration-300 hover:bg-secondary/92 sm:h-[52px]"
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
                className="h-12 min-w-[200px] border-2 border-white/75 bg-white/10 font-semibold text-white backdrop-blur-sm transition-colors duration-300 hover:bg-white hover:text-zinc-900 sm:h-[52px]"
              >
                <Link href="/contact#locatii">
                  <MapPin className="mr-2 h-5 w-5" />
                  Vezi locațiile
                </Link>
              </Button>
              <Button
                asChild
                variant="secondary"
                size="lg"
                className="h-12 min-w-[200px] border border-white/25 bg-transparent font-semibold text-white transition-colors duration-300 hover:bg-white/12 sm:h-[52px]"
              >
                <Link href="/contact">Contact rapid</Link>
              </Button>
            </div>
            <p className="mt-6 text-sm text-primary-foreground/85">
              <Link href="/contact#locatii" className="font-semibold underline decoration-white/45 underline-offset-[6px] hover:text-white hover:decoration-white">
                Deschide locațiile pe hartă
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
