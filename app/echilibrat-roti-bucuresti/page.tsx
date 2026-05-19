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
  CircleDot,
  CheckCircle2,
} from "lucide-react"
import { EchilibratRotiFaq } from "./echilibrat-roti-faq"
import { ServicePageSchema } from "@/components/schema-org"
import { absoluteUrl } from "@/lib/site-seo"

/** Imagini dedicate — `public/images/echilibrare roti/` (URL public începe cu `/images/...`) */
const ER = {
  hero: "/images/echilibrare roti/echilibrat-roti-sector-2.webp.jpg",
  aparatService: "/images/echilibrare roti/aparat-echilibrare-roti.webp.jpg",
  roataMontaj: "/images/echilibrare roti/echilibrare-anvelope-bucuresti.webp.jpg",
  bandAtelier: "/images/echilibrare roti/vulcanizare-roti-bucuresti.webp.jpg",
  /** Aceeași fotografie ca roataMontaj — alt și crop diferit pentru Sec. 5 */
  verificareRoata: "/images/echilibrare roti/echilibrare-anvelope-bucuresti.webp.jpg",
  wideBand: "/images/echilibrare roti/vulcanizare-roti-bucuresti.webp.jpg",
} as const

const OG_IMAGE = ER.hero

export const metadata: Metadata = {
  title: "Echilibrat Roți București Sector 2, Sector 3 și Sector 5",
  description:
    "Servicii de echilibrat roți în București, Sector 2, Sector 3 și Sector 5. Elimină vibrațiile în volan și uzura neuniformă a anvelopelor. Locații în Pantelimon, Colentina, Dudești Pantelimon, Republica și Rahova.",
  keywords:
    "echilibrat roti bucuresti, echilibrare roti sector 2, echilibrare roti sector 5, vibrații volan, vulcanizare pantelimon, rahova, colentina",
  alternates: {
    canonical: absoluteUrl("/echilibrat-roti-bucuresti"),
  },
  openGraph: {
    title: "Echilibrat Roți București Sector 2, Sector 3 și Sector 5",
    description:
      "Echilibrare roți profesională pentru confort și uzură uniformă — Pantelimon, Colentina, Rahova, Republica și zone învecinate.",
    url: absoluteUrl("/echilibrat-roti-bucuresti"),
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Echilibrat Roți București Sector 2, Sector 3 și Sector 5",
    description:
      "Diagnostic și echilibrare roți pentru vibrații în volan și întreținere corectă după montajul anvelopelor.",
    images: [OG_IMAGE],
  },
}

const sec = "border-b border-border/50 py-10 sm:py-11 lg:py-[3.35rem]"
const inner =
  "mx-auto w-full max-w-5xl px-4 sm:px-6 lg:max-w-6xl lg:px-8 xl:max-w-7xl xl:px-10"
const read =
  "mx-auto w-full max-w-[40rem] text-[17px] leading-[1.78] text-foreground/92 sm:text-[1.06rem] lg:max-w-[42rem] xl:max-w-[44rem]"
const readWide =
  "mx-auto w-full max-w-[40rem] text-[17px] leading-[1.78] text-foreground/92 sm:text-[1.06rem] lg:max-w-[46rem] xl:max-w-[48rem]"
const contentGrid = "mx-auto mt-7 grid w-full gap-6 lg:grid-cols-2 lg:gap-8 xl:gap-10"
const h2 =
  "font-montserrat mb-4 scroll-mt-28 border-l-[3px] border-primary pl-4 text-2xl font-bold tracking-tight text-foreground sm:mb-5 sm:text-3xl lg:pl-5 lg:text-[1.75rem] lg:leading-snug"
const h3 =
  "font-montserrat mb-3 text-lg font-semibold leading-snug text-foreground sm:text-xl"

function CtaRow({ className = "", variant = "light" }: { className?: string; variant?: "light" | "dark" }) {
  const wrap =
    variant === "dark"
      ? "rounded-2xl border border-white/18 bg-black/38 p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-md"
      : "rounded-2xl border border-border/70 bg-gradient-to-br from-card via-card to-muted/30 p-6 shadow-md ring-1 ring-black/[0.04] transition-shadow duration-300 hover:shadow-lg"

  const btnPri =
    "h-14 min-w-[220px] justify-center bg-primary px-6 font-semibold text-primary-foreground shadow-[0_10px_38px_rgba(220,38,38,0.38)] transition-all duration-300 hover:-translate-y-px hover:bg-primary/[0.96] hover:shadow-[0_14px_46px_rgba(220,38,38,0.42)]"
  const btnOutDark =
    "h-14 min-w-[220px] justify-center border-2 border-white/80 bg-white/12 font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:border-white hover:bg-white hover:text-zinc-900 hover:shadow-lg"
  const btnSecDark =
    "h-14 min-w-[220px] justify-center border border-white/28 bg-transparent font-semibold text-white transition-all duration-300 hover:bg-white/14"
  const btnOutLight =
    "h-14 min-w-[220px] justify-center border-2 border-primary/28 bg-background font-semibold transition-all duration-300 hover:border-primary/45 hover:bg-muted/45 hover:shadow-md"
  const btnSecLight =
    "h-14 min-w-[220px] justify-center border border-border/80 bg-secondary/90 font-semibold shadow-sm transition-all duration-300 hover:bg-secondary hover:shadow-md"

  return (
    <div className={`${wrap} ${className}`}>
      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
        <Button asChild size="lg" className={btnPri}>
          <a href="tel:0729088920">
            <Phone className="mr-2 h-5 w-5 shrink-0" />
            Sună acum
          </a>
        </Button>
        <Button asChild variant="outline" size="lg" className={variant === "dark" ? btnOutDark : btnOutLight}>
          <Link href="/contact#locatii">
            <MapPin className="mr-2 h-5 w-5 shrink-0" />
            Vezi locațiile
          </Link>
        </Button>
        <Button asChild variant="secondary" size="lg" className={variant === "dark" ? btnSecDark : btnSecLight}>
          <a href="tel:0729088920">Programează-te rapid</a>
        </Button>
      </div>
    </div>
  )
}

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
    <div className="rounded-2xl border border-primary/28 bg-gradient-to-r from-primary/[0.08] via-background to-muted/45 p-5 shadow-md ring-1 ring-black/[0.045] transition-all duration-300 hover:border-primary/35 hover:shadow-lg sm:flex sm:items-center sm:justify-between sm:gap-8 sm:p-6">
      <div className="mb-4 sm:mb-0">
        <p className="mb-1.5 text-xs font-bold uppercase tracking-[0.14em] text-primary">{kicker}</p>
        <p className="max-w-xl font-montserrat text-base font-semibold leading-snug text-foreground sm:text-lg">{title}</p>
      </div>
      <Button
        asChild
        className="h-12 shrink-0 bg-primary px-7 font-semibold text-primary-foreground shadow-[0_8px_28px_rgba(220,38,38,0.35)] transition-all duration-300 hover:-translate-y-px hover:bg-primary/[0.96] hover:shadow-[0_12px_34px_rgba(220,38,38,0.4)]"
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
    <div className={inner}>
      <div className="h-px w-full bg-gradient-to-r from-transparent via-border to-transparent" aria-hidden />
    </div>
  )
}

function MidDarkCtaBand() {
  return (
    <section className="relative border-y border-white/10 bg-zinc-950 py-11 text-white lg:py-12">
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,rgba(220,38,38,0.16)_0%,transparent_44%,rgba(0,0,0,0.38)_100%)]" aria-hidden />
      <div className={`${inner} relative text-center`}>
        <div className="mx-auto mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-primary">
          <Gauge className="h-3.5 w-3.5" />
          Echilibrare roți · Sector 2 · Sector 3 · Sector 5
        </div>
        <p className="mx-auto mb-3 max-w-2xl text-lg font-semibold leading-snug text-white lg:max-w-3xl lg:text-xl xl:max-w-[40rem]">
          Confort în volan și rulare stabilă încep cu roți echilibrate corect.
        </p>
        <p className="mx-auto mb-6 max-w-2xl text-sm leading-relaxed text-white/88 sm:text-[15px] lg:max-w-3xl xl:max-w-[40rem]">
          Pantelimon, Colentina și Doamna Ghica în Sector 2, Dudești Pantelimon și Republica în Sector 3, plus Rahova și Sebastian în Sector 5 — sună pentru ghidare rapidă sau deschide{" "}
          <Link href="/contact" className="font-semibold text-primary underline-offset-4 hover:underline">
            pagina de contact
          </Link>
          .
        </p>
        <div className="flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap sm:justify-center">
          <Button
            asChild
            size="lg"
            className="h-14 min-w-[200px] bg-primary font-semibold text-primary-foreground shadow-[0_12px_42px_rgba(220,38,38,0.38)] transition-all duration-300 hover:-translate-y-px hover:bg-primary/92"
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
            className="h-14 min-w-[200px] border-2 border-white/75 bg-white/10 font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:bg-white hover:text-zinc-900 hover:shadow-lg"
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
            className="h-14 min-w-[200px] border border-white/22 bg-transparent font-semibold text-white transition-all duration-300 hover:bg-white/12"
          >
            <Link href="/contact">Contact rapid</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}

function ImgFrame({ className = "", children }: { className?: string; children: ReactNode }) {
  return (
    <div
      className={`relative overflow-hidden rounded-3xl border border-border/70 bg-muted/25 shadow-2xl ring-1 ring-black/[0.055] transition-all duration-300 hover:shadow-[0_28px_70px_-24px_rgba(0,0,0,0.22)] ${className}`}
    >
      {children}
    </div>
  )
}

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
    <Card className="group h-full rounded-2xl border-border/70 bg-card shadow-md ring-1 ring-black/[0.045] transition-all duration-300 hover:shadow-lg hover:ring-primary/14">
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
                <div className="text-[17px] leading-[1.78] text-foreground/92 sm:text-[1.06rem] [&_a]:font-semibold [&_a]:text-primary [&_a]:underline-offset-4 [&_a]:hover:underline">
                  {children}
                </div>
              </>
            ) : (
              <div className="text-[17px] leading-[1.78] text-foreground/92 sm:text-[1.06rem] [&_a]:font-semibold [&_a]:text-primary [&_a]:underline-offset-4 [&_a]:hover:underline">
                {children}
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

function TrustMiniRow() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 rounded-2xl border border-border/60 bg-card/80 px-5 py-4 text-sm font-medium text-foreground/85 shadow-sm ring-1 ring-black/[0.03]">
      <span className="inline-flex items-center gap-2">
        <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" aria-hidden />
        Recomandări clare după inspecție
      </span>
      <span className="inline-flex items-center gap-2">
        <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" aria-hidden />
        Program extins · multiple locații
      </span>
      <span className="inline-flex items-center gap-2">
        <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" aria-hidden />
        Accent pe confort și siguranță
      </span>
    </div>
  )
}

export default function EchilibratRotiPage() {
  return (
    <>
      <ServicePageSchema
        name="Echilibrare Roți"
        description="Servicii de echilibrare roți în București, Sector 2, Sector 3 și Sector 5."
        path="/echilibrat-roti-bucuresti"
      />
      <link rel="preload" as="image" href={encodeURI(ER.hero)} fetchPriority="high" />
      <Header />
      <main id="page-main" className="min-w-0 overflow-x-hidden bg-background">
        {/* Hero */}
        <section className="relative isolate min-h-[min(58vh,620px)] w-full overflow-hidden bg-zinc-950 lg:min-h-[min(72vh,760px)]">
          <div className="pointer-events-none absolute inset-0">
            <Image
              src={ER.hero}
              alt="Echilibrat roți București Sector 2 — service auto pentru roți echilibrate și confort la rulare"
              fill
              priority
              fetchPriority="high"
              sizes="100vw"
              className="scale-[1.03] object-cover object-[center_48%] max-lg:object-[center_52%] sm:object-[center_44%] lg:object-[center_40%]"
            />
          </div>
          <div className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(ellipse_82%_62%_at_50%_48%,transparent_18%,rgba(0,0,0,0.58)_100%)]" aria-hidden />
          <div
            className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-black/68 via-black/45 to-black/80 lg:bg-[linear-gradient(108deg,rgba(0,0,0,0.74)_0%,rgba(0,0,0,0.4)_46%,rgba(0,0,0,0.28)_100%)]"
            aria-hidden
          />
          <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-black/58 via-transparent to-black/42" aria-hidden />

          <div className="relative z-[2] mx-auto flex min-h-[min(58vh,620px)] w-full max-w-5xl flex-col justify-center px-4 pb-16 pt-24 sm:px-6 lg:min-h-[min(72vh,760px)] lg:max-w-6xl lg:px-8 lg:pb-[5.25rem] lg:pt-28 xl:max-w-7xl xl:px-10">
            <div className="mb-5 inline-flex w-fit items-center gap-2 rounded-full border border-white/16 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] text-white shadow-lg backdrop-blur-md">
              <span className="size-2 animate-pulse rounded-full bg-primary shadow-[0_0_12px_rgba(220,38,38,0.85)]" />
              Service roți · Echilibrare profesională
            </div>
            <h1 className="font-montserrat mb-8 max-w-4xl text-balance text-4xl font-bold leading-[1.06] tracking-tight text-white [text-shadow:0_4px_44px_rgba(0,0,0,0.58)] lg:mb-10 lg:text-5xl xl:mb-11 xl:text-[3.35rem]">
              Echilibrat Roți București Sector 2, Sector 3 și Sector 5
            </h1>
            <p className="mb-6 max-w-[42rem] text-lg leading-[1.84] tracking-[0.012em] text-white/94 [text-shadow:0_2px_24px_rgba(0,0,0,0.5)] sm:leading-[1.86] lg:mb-7 lg:max-w-[46rem] lg:text-xl lg:leading-[1.88] xl:leading-[1.9]">
              Vibrații în volan sau puls la viteze mai mari? În București, în Sector 2, Sector 3 și Sector 5, îți oferim echilibrare roți pentru ansambluri stabile, recomandări transparente după montaj și întreținere inteligentă a anvelopelor — în linie cu serviciile prezentate și pe{" "}
              <Link href="/" className="font-semibold text-white underline decoration-primary decoration-2 underline-offset-[5px] hover:text-primary">
                pagina principală Service Roți
              </Link>
              .
            </p>
            <CtaRow variant="dark" />
            <div className="mt-6 max-w-xl rounded-xl border border-white/14 bg-black/30 px-4 py-3.5 text-sm leading-relaxed text-white/88 backdrop-blur-md sm:mt-7">
              Ai nevoie și de verificare structurală a jantei? Vezi ghidul pentru{" "}
              <Link href="/indreptat-jante-bucuresti" className="font-medium text-primary hover:text-primary/90">
                îndreptat jante București
              </Link>
              , plus{" "}
              <Link href="/hotel-anvelope-bucuresti" className="font-medium text-primary hover:text-primary/90">
                hotel anvelope București
              </Link>{" "}
              pentru sezon.
            </div>
          </div>
        </section>

        {/* Overlap trust */}
        <section className="relative z-10 -mt-10 border-x border-t border-border/60 bg-gradient-to-b from-background via-background to-muted/30 px-4 pb-16 pt-12 shadow-[0_-28px_72px_-30px_rgba(0,0,0,0.15)] sm:px-6 lg:-mt-14 lg:rounded-t-[2rem] lg:pb-[4.5rem] lg:pt-16">
          <div className="mx-auto w-full max-w-5xl lg:max-w-6xl xl:max-w-7xl">
            <div className="mb-10 text-center lg:mb-12">
              <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-primary">Încredere · claritate · ritm bun la drum</p>
              <h2 className="font-montserrat text-balance text-2xl font-bold text-foreground lg:text-3xl">
                Echilibrare corectă pentru volan lin și uzură mai previzibilă
              </h2>
            </div>
            <div className="mb-10 grid gap-4 sm:grid-cols-3">
              {[
                { n: "4+", l: "Locații active", d: "Sector 2, Sector 3 și Sector 5" },
                { n: "07–21:30", l: "Program principal", d: "Variații pe punct de lucru" },
                { n: "Rapid", l: "Flux organizat", d: "După evaluare la fața locului" },
              ].map((s) => (
                <Card
                  key={s.l}
                  className="border-border/70 bg-card text-center shadow-md ring-1 ring-black/[0.035] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl"
                >
                  <CardContent className="p-6">
                    <p className="font-montserrat text-2xl font-bold text-primary">{s.n}</p>
                    <p className="mt-1.5 font-semibold text-foreground">{s.l}</p>
                    <p className="mt-1 text-sm leading-relaxed text-foreground/80">{s.d}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
            <TrustMiniRow />
          </div>
        </section>

        {/* Intro */}
        <section className={sec}>
          <div className={inner}>
            <div className={contentGrid}>
              <PremiumTextCard
                icon={Gauge}
                heading={<h2 className={`${h2} mb-0 border-none pl-0`}>Echilibrat roți în București pentru rulare stabilă și confort la drum</h2>}
              >
                <p className="max-w-none">
                  Drumul din București te aduce des în scenarii unde confortul mașinii se schimbă „din senin”: după un schimb de anvelope, după montarea unei roți de rezervă sau după săptămâni în care simți un freamăt în volan doar peste anumite viteze. Echilibrarea roților este intervenția prin care corectezi distribuția maselor în montajul curent al ansamblului roată–anvelopă, astfel încât rotirea să fie mai uniformă și solicitările transmise spre direcție să scadă acolo unde dezechilibrul era cauza principală.
                </p>
                <p className="max-w-none pt-4">
                  În punctele noastre din Sector 2, Sector 3 și Sector 5 lucrăm cu mindset de service premium: îți explicăm ce observăm, îți spunem dacă echilibrarea este suficientă sau dacă merită coroborată cu alte verificări, și îți oferim context practic pentru întreținerea pneurilor — inclusiv trimitere utilă către{" "}
                  <Link href="/vulcanizare-auto-bucuresti">vulcanizare auto București</Link> pentru montaj și presiuni corecte.
                </p>
              </PremiumTextCard>
              <ImgFrame className="aspect-[4/3]">
                <Image
                  src={ER.aparatService}
                  alt="Aparat profesional de echilibrare roți în service București — montaj și finisare ansamblu roată-anvelopă"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-[center_48%] max-lg:object-[center_55%]"
                  loading="lazy"
                />
              </ImgFrame>
            </div>
            <div className="mx-auto mt-10 max-w-3xl">
              <MiniConversionStrip
                kicker="Primul pas simplu"
                title="Te deranjează volanul la viteză? Sună și descrie simptomul."
                buttonHref="tel:0729088920"
                buttonLabel="Sună acum"
              />
            </div>
          </div>
        </section>

        <SectionDivider />

        {/* Când ai nevoie + semne */}
        <section className={`${sec} bg-muted/35`}>
          <div className={inner}>
            <h2 className={`${h2} mx-auto w-full max-w-4xl text-center sm:text-left`}>Când ai nevoie de echilibrare roți?</h2>
            <div className={contentGrid}>
              <PremiumTextCard icon={Info}>
                <p className="max-w-none">
                  În mod uzual este indicată după operațiuni care modifică modul în care anvelopa „șade” pe jantă sau după ce observi semne clare de rulare neuniformă: vibrații care apar și dispar în funcție de viteză, puls ușor în volan pe drum drept sau senzația că mașina nu mai este la fel de „lină” după montaj. În oraș, unde accelerațiile și frânările sunt foarte dese, micile probleme de echilibru devin vizibile mai repede decât pe drum lung cu viteză constantă.
                </p>
                <p className="max-w-none pt-4">
                  De asemenea, dacă ai făcut recent un schimb de sezon sau ai mutat roțile între axe, este momentul potrivit pentru o verificare profesionistă — mai ales dacă simți că feedback-ul din volan s-a schimbat. Pentru depozitare și logistică anvelope, mulți clienți combină vizita cu informații din zona de{" "}
                  <Link href="/hotel-anvelope-bucuresti">hotel anvelope București</Link>.
                </p>
              </PremiumTextCard>
              <div className="rounded-2xl border border-border/70 bg-card p-7 shadow-md ring-1 ring-black/[0.04] sm:p-8">
                <div className="mb-5 flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/[0.09] ring-1 ring-primary/25">
                    <CircleDot className="h-5 w-5 text-primary" aria-hidden />
                  </div>
                  <h2 className={`${h2} mb-0 border-none pl-0`}>Semne că ai nevoie de echilibrat roți</h2>
                </div>
                <ul className="space-y-3.5 text-[17px] leading-relaxed text-foreground/92">
                  <li className="flex gap-3">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                    Vibrație periodică în volan, adesea dependentă de viteză.
                  </li>
                  <li className="flex gap-3">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                    Zgomot sau „ureche” nou la rulare după montajul anvelopelor.
                  </li>
                  <li className="flex gap-3">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                    Uzură neuniformă vizibilă sau consum diferit între poziții similare de rulare.
                  </li>
                  <li className="flex gap-3">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                    Senzație mai dură în direcție după săptămâni aglomerate în trafic intens.
                  </li>
                </ul>
              </div>
            </div>

            <div className="mx-auto mt-12 grid gap-8 lg:grid-cols-2 lg:gap-10 xl:gap-12">
              <PremiumTextCard
                icon={Gauge}
                heading={<h2 className={`${h2} mb-0 border-none pl-0`}>Vibrații în volan la viteze mari? Roțile pot fi dezechilibrate</h2>}
              >
                <p className="max-w-none">
                  La viteze mai mari, imperfecțiunile rotirii tind să se amplifice: un ansamblu care este „aproape ok” la 50 km/h poate deveni deranjant la 90–110 km/h pe segmente deschise — inclusiv pe ieșiri spre zone precum Republica sau pe porțiuni unde ritmul traficului crește. Important este să nu confunzi mereu vibrația cu alte defecțiuni: un diagnostic bun îți spune dacă echilibrarea este soluția principală sau dacă trebuie să investigăm și alți factori.
                </p>
              </PremiumTextCard>
              <ImgFrame className="aspect-[4/3]">
                <Image
                  src={ER.roataMontaj}
                  alt="Echilibrare anvelope și roți București — ansamblu roată-anvelopă pregătit pentru rulare stabilă fără vibrații în volan"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-[center_45%] max-lg:object-[center_58%]"
                  loading="lazy"
                />
              </ImgFrame>
            </div>

            <div className="mx-auto mt-12">
              <Button asChild size="lg" className="h-12 w-full bg-primary font-semibold shadow-md transition-all hover:bg-primary/92 sm:w-auto">
                <Link href="/contact">
                  Verifică cea mai apropiată vulcanizare
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* De ce + după schimb */}
        <section className={sec}>
          <div className={inner}>
            <div className={contentGrid}>
              <PremiumTextCard
                icon={Wrench}
                heading={<h2 className={`${h2} mb-0 border-none pl-0`}>De ce se dezechilibrează roțile?</h2>}
              >
                <p className="max-w-none">
                  Roata este un sistem dinamic: micile diferențe de masă, uzura anvelopei, istoricul montajelor și chiar depuneri pot schimba modul în care ansamblul se comportă la rotire. În București, unde direcția este solicitată continuu în viraje strânse și frânări repetate, simptomele pot apărea mai devreme decât te aștepți. Dezechilibrul nu înseamnă neapărat că ai greșit ceva — este adesea o consecință firească a utilizării și a întreținerii periodice.
                </p>
                <p className="max-w-none pt-4">
                  În scenarii după impacturi puternice la groapă sau bordură, problema poate fi mixtă: poate exista și un factor structural la jantă. În aceste cazuri îți recomandăm să citești și materialele despre{" "}
                  <Link href="/indreptat-jante-bucuresti">îndreptare jante</Link>, pentru că uneori echilibrarea ajută mult, dar nu înlocuiește nevoia unei soluții corecte pentru deformare.
                </p>
              </PremiumTextCard>
              <PremiumTextCard
                icon={Sparkles}
                heading={<h2 className={`${h2} mb-0 border-none pl-0`}>Echilibrare roți după schimbul de anvelope</h2>}
              >
                <p className="max-w-none">
                  Schimbul de sezon este punctul în care mulți șoferi își actualizează și presiunile, și percepția despre cum „sună” mașina pe drum. După demontare și remontare, distribuția maselor în montajul nou poate fi diferită, iar vibrațiile pot apărea chiar dacă anterior nu erai obișnuit cu ele. Din perspectiva întreținerii premium, echilibrarea este parte din pachetul recomandat pentru ansamblu stabil și pentru uzură mai uniformă pe termen mediu.
                </p>
                <p className="max-w-none pt-4">
                  Dacă tocmai ai schimbat setul și simți că „ceva nu mai e la fel”, nu este neapărat un semn că montajul a fost greșit: uneori este vorba despre combinația dintre poziția finală a anvelopei pe jantă și nevoia unei finisări precise pe aparat. În aceeași logică, dacă ai rotit roțile între axe pentru uzură mai uniformă, este util să tratezi vizita ca pe un moment de reset tehnic al ansamblului, nu doar ca pe o simplă mutare fizică a discului.
                </p>
              </PremiumTextCard>
            </div>
            <div className="mx-auto mt-12 max-w-4xl">
              <MiniConversionStrip
                kicker="După montaj"
                title="Reîncarcă-ți încrederea în drum cu o verificare dedicată roților."
                buttonHref="/contact"
                buttonLabel="Programează-te rapid"
              />
            </div>
          </div>
        </section>

        <MidDarkCtaBand />

        {/* Sector 2 */}
        <section className={`${sec} bg-muted/35`}>
          <div className={inner}>
            <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-12 xl:gap-14">
              <div className="space-y-10">
                <PremiumTextCard
                  icon={MapPin}
                  heading={<h2 className={`${h2} mb-0 border-none pl-0`}>Echilibrat roți Sector 2 București</h2>}
                >
                  <p className="max-w-none">
                    Sector 2 agregă trasee foarte diferite: arteriale rapide, zone rezidențiale și coridoare intense precum Pantelimon (Sector 2) sau zona spre Republica (Sector 3). Pentru șoferii care fac naveta zilnic, confortul în volan nu este un lux — este un indicator că ansamblul roată–anvelopă și direcția lucrează predictibil. În punctele noastre de lucru te ajutăm să înțelegi dacă echilibrarea este suficientă sau dacă este util să combinăm cu alte verificări practice recomandate după context.
                  </p>
                </PremiumTextCard>

                <PremiumTextCard
                  icon={Gauge}
                  heading={<h3 className={`${h3} border-l-[3px] border-primary pl-3`}>Echilibrat roți Pantelimon</h3>}
                >
                  <p className="max-w-none">
                    În Pantelimon, ritmul traficului și succesiunea accelerărilor pot face ca simptomele de dezechilibru să iasă în evidență mai repede. Mulți clienți ajung după schimbul de anvelope sau după ce observă o pulsație pe drum drept. În același flux poți aborda și subiecte legate de montaj și presiuni prin zona de{" "}
                    <Link href="/vulcanizare-auto-bucuresti">vulcanizare București</Link>, astfel încât să pleci cu roțile pregătite pentru oraș.
                  </p>
                </PremiumTextCard>

                <PremiumTextCard
                  icon={Gauge}
                  heading={<h3 className={`${h3} border-l-[3px] border-primary pl-3`}>Echilibrat roți Doamna Ghica - Colentina</h3>}
                >
                  <p className="max-w-none">
                    Zona Doamna Ghica–Colentina este caracterizată de curse scurte și schimbări frecvente de ritm — exact mediul unde volanul comunică primul dacă există o mică instabilitate la rotire. În service îți explicăm diferența dintre un simplu disconfort și un semnal care necesită investigare suplimentară, ca să nu ghicești în întuneric sau să repeți aceeași intervenție fără efect.
                  </p>
                </PremiumTextCard>

                <PremiumTextCard
                  icon={MapPin}
                  heading={<h2 className={`${h2} mb-0 border-none pl-0`}>Echilibrat roți Sector 3 București</h2>}
                >
                  <div className="space-y-4">
                    <h3 className={`${h3} border-l-[3px] border-primary pl-3`}>Echilibrat roți Dudești Pantelimon - Republica · Sector 3</h3>
                    <p className="max-w-none">
                      Pe direcțiile care converg spre Republica și zone adiacente, vitezele mai mari între intersecții pot amplifica vibrațiile dacă roțile nu sunt echilibrate corect. Este un scenariu clasic în care clientul descrie foarte bine simptomul: „se simte la drum lung, nu în oraș”. În astfel de cazuri, echilibrarea corectă poate îmbunătăți clar confortul și poate contribui la protejarea anvelopei față de solicitări repetate inutile.
                    </p>
                  </div>
                </PremiumTextCard>
              </div>

              <div className="lg:sticky lg:top-28">
                <ImgFrame className="aspect-[4/3]">
                  <Image
                    src={ER.bandAtelier}
                    alt="Vulcanizare și service roți București — atelier pentru montaj anvelope și echilibrare roți Sector 2"
                    fill
                    sizes="(max-width: 1024px) 100vw, 45vw"
                    className="object-cover object-[center_42%] max-lg:object-[center_50%]"
                    loading="lazy"
                  />
                </ImgFrame>
              </div>
            </div>
          </div>
        </section>

        {/* Sector 5 */}
        <section className={sec}>
          <div className={inner}>
            <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
              <ImgFrame className="aspect-[4/3] lg:order-2">
                <Image
                  src={ER.verificareRoata}
                  alt="Service roți Sector 5 București Rahova — echilibrare roți și îngrijire anvelope pentru uzură uniformă"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-[center_38%] max-lg:object-[center_62%]"
                  loading="lazy"
                />
              </ImgFrame>
              <div className="lg:order-1">
                <PremiumTextCard
                  icon={MapPin}
                  heading={<h2 className={`${h2} mb-0 border-none pl-0`}>Echilibrat roți Sector 5 București</h2>}
                >
                  <p className="max-w-none">
                    În Sector 5, mixul dintre arteriale, linii de tramvai și porțiuni înguste creează un profil de solicitare complex pentru roți și direcție. Zone precum Rahova, Sebastian sau zona Strada Triunghiului sunt exemple unde impactul urban este constant: porțiuni denivelate, manevre bruște și viteze variabile. Pentru șoferii din zonă, echilibrarea corectă este adesea prima intervenție clară și rapidă atunci când simptomul este tipic pentru dezechilibru.
                  </p>
                </PremiumTextCard>

                <div className="mt-8">
                  <PremiumTextCard
                    icon={ShieldCheck}
                    heading={<h3 className={`${h3} border-l-[3px] border-primary pl-3`}>Echilibrat roți Rahova</h3>}
                  >
                    <p className="max-w-none">
                      Rahova și împrejurimile incluzând Sebastian sunt cartiere unde „micile problemă” din volan pot escalada dacă sunt ignorate: uzura devine neuniformă, confortul scade și apare oboseala la drum lung. În service îți propunem un parcurs simplu: înțelegerea simptomului, verificarea și echilibrarea corectă, apoi recomandări pentru întreținere continuă.
                    </p>
                  </PremiumTextCard>
                </div>

                <div className="mx-auto mt-10">
                  <Button asChild variant="outline" size="lg" className="h-12 w-full border-2 border-primary/30 font-semibold transition-all hover:border-primary/50 hover:bg-muted/40 sm:w-auto">
                    <Link href="/contact">Verifică cea mai apropiată vulcanizare</Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Diferență îndreptare */}
        <section className={`${sec} bg-muted/35`}>
          <div className={inner}>
            <div className={contentGrid}>
              <PremiumTextCard
                icon={Info}
                heading={<h2 className={`${h2} mb-0 border-none pl-0`}>Diferența dintre echilibrare roți și îndreptare jante</h2>}
              >
                <p className="max-w-none">
                  Echilibrarea corectează distribuția maselor în ansamblul care se rotește și se lucrează cu plăcuțe și proces dedicat pe aparat. Îndreptarea jantei abordează deformarea geometrică a jantei după impacturi și este cu totul alt tip de intervenție structurală. Simptomele se pot suprapune — volanul poate „bate” și în cele două scenarii — dar soluția corectă diferă, iar uneori ai nevoie de pași complementari.
                </p>
                <p className="max-w-none pt-4">
                  Pentru subiectul îndreptării și pentru clarificări legate de siguranță după lovituri la roată, pagina{" "}
                  <Link href="/indreptat-jante-bucuresti">îndreptat jante București</Link> este un ghid bun. În service preferăm să nu forțăm o singură etichetă pe problemă: stabilim diagnosticul potrivit pentru situația ta.
                </p>
              </PremiumTextCard>
              <div className="rounded-2xl border border-amber-500/35 bg-amber-500/[0.07] p-7 shadow-md ring-1 ring-amber-500/18 sm:p-8">
                <div className="flex gap-4">
                  <AlertTriangle className="mt-1 h-7 w-7 shrink-0 text-amber-700 dark:text-amber-400" aria-hidden />
                  <div>
                    <h2 className={`${h2} mb-3 border-none pl-0`}>Ce se întâmplă dacă mergi cu roțile dezechilibrate?</h2>
                    <p className="text-[17px] leading-[1.78] text-foreground/92">
                      Pe termen scurt pierzi confort și claritate în direcție; pe termen lung crești riscul de uzură neuniformă și poți solicita inutil componente ale direcției și rulmenții. În situații limită — frânare puternică sau evitări bruște — predictibilitatea contează enorm. Traficul din București nu iartă improvizațiile: dacă simți că volanul vorbește diferit, merită rezolvat temperat și profesionist, nu amânat la nesfârșit.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Uzură + față-spate */}
        <section className={sec}>
          <div className={inner}>
            <div className={contentGrid}>
              <PremiumTextCard
                icon={Droplets}
                heading={<h2 className={`${h2} mb-0 border-none pl-0`}>Uzura anvelopelor cauzată de roți dezechilibrate</h2>}
              >
                <p className="max-w-none">
                  Anvelopa „își spune” propria poveste prin uzură: când rotirea nu este uniformă, apar tipare care nu sunt doar estetice — sunt indicii de solicitare mecanică. În timp, plătești costul în kilometri pierduți din viața utilă a pneului și în confort. Echilibrarea nu este singurul factor al uzurii, dar este unul dintre cei mai corectați rapid și cu impact direct la senzația din volan.
                </p>
              </PremiumTextCard>
              <PremiumTextCard
                icon={Gauge}
                heading={<h2 className={`${h2} mb-0 border-none pl-0`}>Echilibrare roți față/spate</h2>}
              >
                <p className="max-w-none">
                  În funcție de tracțiune și de modul în care este construită mașina ta, simptomele pot fi mai vizibile pe anumite punți — dar asta nu înseamnă automat că „doar o roată” este problema. În practică, evaluăm ansamblul și istoricul montajului. Uneori clientul simte în volan o pulsație care vine din față; alteori senzația este mai generală. În ambele variante, procesul corect pornește din observație și măsurătoare, nu din presupuneri.
                </p>
                <p className="max-w-none pt-4">
                  De aceea nu îți recomandăm să „ghicești” punți sau să amâni după principiul „probabil e spatele”: în trafic intens, confortul slab te obosește și îți micșorează marja de reacție. După echilibrarea corectă, mulți șoferi descriu același lucru: mașina revine la un comportament previzibil pe drum drept, iar solicitarea în volan devine mai uniformă la viteze unde înainte simțeai pulsul.
                </p>
              </PremiumTextCard>
            </div>
          </div>
        </section>

        {/* Aliaj tablă + SUV */}
        <section className={`${sec} bg-muted/35`}>
          <div className={inner}>
            <div className="grid gap-8 lg:grid-cols-2 lg:gap-10 xl:gap-12">
              <PremiumTextCard
                icon={Wrench}
                heading={<h2 className={`${h2} mb-0 border-none pl-0`}>Echilibrat roți pentru jante aliaj și jante tablă</h2>}
              >
                <p className="max-w-none">
                  Indiferent dacă ai jante din aliaj sau din tablă, principiul este același: vrei un montaj stabil și o distribuție a maselor adaptată ansamblului real, nu unei scheme teoretice. Diferențele apar la detalii practice — cum se comportă janta la solicitări și cum arată istoricul montajelor — dar procesul de echilibrare rămâne esențial pentru confort și pentru uzură previzibilă.
                </p>
              </PremiumTextCard>
              <PremiumTextCard
                icon={ShieldCheck}
                heading={<h2 className={`${h2} mb-0 border-none pl-0`}>Echilibrare roți pentru autoturisme, SUV-uri și autoutilitare</h2>}
              >
                <p className="max-w-none">
                  SUV-urile și autoutilitarele aduc masă și dimensiuni de roată care schimbă felul în care resimți vibrațiile: uneori mai „filtrate”, alteori mai brutale în funcție de suspensie și anvelope. În București, unde livrările și sarcina utilă sunt la ordinea zilei, întreținerea corectă a roților este parte din costul total de utilizare. Ne dorim să pleci cu senzația că mașina este stabilă, previzibilă și pregătită pentru drum zilnic și pentru drum lung.
                </p>
              </PremiumTextCard>
            </div>
          </div>
        </section>

        {/* Cum se face + montaj */}
        <section className={sec}>
          <div className={inner}>
            <div className="mx-auto max-w-4xl">
              <PremiumTextCard
                icon={Sparkles}
                heading={<h2 className={`${h2} mb-0 border-none pl-0`}>Cum se face echilibrarea roților?</h2>}
              >
                <p className="max-w-none pb-5">
                  În mod tipic, procesul include montarea ansamblului pe aparat, citirea dezechilibrului și aplicarea plăcuțelor în pozițiile corecte, urmate de reverificare. În realitatea din service, tehnicienii coroborează asta cu observația ansamblului (și cu istoricul tău ca șofer), pentru că uneori simptomul din volan are mai multe fațete.
                </p>
                <ol className="list-decimal space-y-4 rounded-2xl border border-border/70 bg-muted/25 p-6 pl-10 text-[17px] leading-relaxed text-foreground/92 shadow-inner ring-1 ring-black/[0.03] marker:font-semibold marker:text-primary">
                  <li className="pl-1">Discuție scurtă despre simptom și istoric (schimb anvelope, relocare roți, incidente).</li>
                  <li className="pl-1">Montaj pe aparat și măsurătoare pentru dezechilibru dinamic.</li>
                  <li className="pl-1">Aplicare plăcuțe și finetuning până la rezultat stabil în parametrii recomandați.</li>
                  <li className="pl-1">Remontaj corect, cu cuplul de strângere recomandat și verificări esențiale la final.</li>
                  <li className="pl-1">Recomandări pentru presiuni și pentru pașii următori dacă simptomul persistă.</li>
                </ol>
              </PremiumTextCard>
            </div>

            <div className={`${contentGrid} mt-12`}>
              <PremiumTextCard
                icon={CheckCircle2}
                heading={<h2 className={`${h2} mb-0 border-none pl-0`}>De ce este importantă echilibrarea după montaj?</h2>}
              >
                <p className="max-w-none">
                  Montajul este momentul în care se schimbă poziția relativă dintre anvelopă și jantă, iar distribuția maselor din ansamblul final nu mai este identică cu cea dinainte. Echilibrarea este una dintre cele mai eficiente modalități de a readuce rotirea într-un regim confortabil și de a reduce solicitările care altfel se propagă spre volan și spre mecanica direcției.
                </p>
              </PremiumTextCard>
              <PremiumTextCard icon={Phone}>
                <p className="max-w-none">
                  Dacă vrei să combinezi vizita cu subiecte conexe — montaj, presiuni, diagnostic vizual la anvelope — zona de{" "}
                  <Link href="/vulcanizare-auto-bucuresti">vulcanizare auto București</Link> din familia Service Roți este un reper util.
                </p>
              </PremiumTextCard>
            </div>

            <div className="mx-auto mt-12 max-w-4xl rounded-2xl border border-primary/22 bg-gradient-to-br from-primary/[0.06] via-background to-muted/35 p-7 shadow-md ring-1 ring-black/[0.04] sm:p-8">
              <h2 className={`${h2} border-none pl-0`}>Echilibrat roți și vulcanizare auto în București</h2>
              <p className={`${readWide} mt-5 max-w-none`}>
                În filozofia Service Roți, roata este tratată ca un sistem: nu doar „punem plăcuțe”, ci îți explicăm cum se leagă confortul de montaj, de presiuni și de întreținere. Pentru multe mașini din București, drumul zilnic este suficient de solicitant încât operațiunile simple dar precise — echilibrare corectă și montaj bun — să facă diferența între o mașină obositoare și una lină. Continuitatea cu{" "}
                <Link href="/">Service Roți — pagina principală</Link> înseamnă aceeași direcție premium: claritate, recomandări oneste și accent pe siguranță.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild className="bg-primary font-semibold shadow-md hover:bg-primary/92">
                  <a href="tel:0729088920">Sună acum</a>
                </Button>
                <Button asChild variant="outline" className="border-2 border-primary/28 font-semibold hover:bg-muted/50">
                  <Link href="/contact#locatii">Vezi locațiile</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Wide visual */}
        <section className={`${sec} bg-muted/35`}>
          <div className={inner}>
            <ImgFrame className="aspect-[21/10] w-full max-lg:aspect-[16/11]">
              <Image
                src={ER.wideBand}
                alt="Vulcanizare roți București — punct de lucru service roți pentru echilibrare și întreținere anvelope în trafic urban"
                fill
                sizes="(max-width: 1024px) 100vw, min(1280px, 92vw)"
                loading="lazy"
                className="object-cover object-[center_46%] max-lg:object-[center_52%]"
              />
            </ImgFrame>
          </div>
        </section>

        {/* Closing Service */}
        <section className={sec}>
          <div className={inner}>
            <div className="flex flex-col gap-10 lg:gap-12">
              <div className="grid gap-8 lg:grid-cols-2 lg:gap-10 xl:gap-12">
                <PremiumTextCard
                  icon={ShieldCheck}
                  heading={<h2 className={`${h2} mb-0 border-none pl-0`}>Service Roți - echilibrare roți în Sector 2, Sector 3 și Sector 5</h2>}
                >
                  <p className="max-w-none">
                    Ne dorim ca experiența ta în punctele noastre să fie calmă și clară: înțelegi ce facem, de ce o facem și ce ai de urmărit după vizită. În contextul drumului bucureștean, unde timpul este premium, abordăm echilibrarea ca pe o intervenție precisă cu efect mare la confort — nu ca pe un formalism tehnic fără sens practic pentru tine ca șofer.
                  </p>
                </PremiumTextCard>
                <PremiumTextCard
                  icon={Sparkles}
                  heading={<h2 className={`${h2} mb-0 border-none pl-0`}>Programare rapidă pentru echilibrat roți în București</h2>}
                >
                  <p className="max-w-none">
                    Poți suna pentru orientare și timpi estimați sau poți folosi{" "}
                    <Link href="/contact#locatii">pagina de contact vulcanizare</Link> pentru locații și întrebări scurte. În intervale aglomerate, un apel rapid ajută la organizare și reduce așteptarea — fără să transformăm vizita într-un lanț de ghicituri despre disponibilitate.
                  </p>
                </PremiumTextCard>
              </div>
              <div className="mx-auto w-full max-w-4xl">
                <CtaRow />
              </div>
            </div>
          </div>
        </section>

        <EchilibratRotiFaq />

        {/* Final CTA */}
        <section className="relative overflow-hidden border-t border-white/10 bg-primary py-10 text-primary-foreground lg:py-11">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_82%_58%_at_50%_-12%,rgba(255,255,255,0.2),transparent_58%)]" aria-hidden />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/28 to-transparent" aria-hidden />
          <div className={`${inner} relative text-center`}>
            <h2 className="font-montserrat mx-auto mb-3 max-w-2xl text-balance text-2xl font-bold tracking-tight sm:text-[1.65rem] lg:max-w-3xl lg:text-3xl xl:max-w-4xl">
              Vrei să dispară pulsul din volan și să rulezi mai liniștit?
            </h2>
            <p className="mx-auto mb-7 max-w-xl text-sm leading-relaxed text-primary-foreground/92 sm:text-base lg:max-w-2xl xl:max-w-[42rem]">
              Sună acum pentru ghidare rapidă către cea mai apropiată locație și pentru recomandări practice după simptome.
            </p>
            <div className="flex flex-col items-center justify-center gap-2.5 sm:flex-row sm:flex-wrap">
              <Button
                asChild
                size="lg"
                className="h-12 min-w-[200px] bg-secondary px-6 font-semibold text-secondary-foreground shadow-lg ring-2 ring-white/18 transition-all duration-300 hover:-translate-y-px hover:bg-secondary/92 sm:h-[52px]"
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
                className="h-12 min-w-[200px] border-2 border-white/78 bg-white/11 font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:bg-white hover:text-zinc-900 hover:shadow-lg sm:h-[52px]"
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
                className="h-14 min-w-[220px] border border-white/26 bg-transparent font-semibold text-white transition-all duration-300 hover:bg-white/14"
              >
                <Link href="/contact">Contact rapid</Link>
              </Button>
            </div>
            <p className="mt-8 text-sm text-primary-foreground/86">
              <Link href="/contact#locatii" className="font-semibold underline decoration-white/48 underline-offset-[6px] hover:text-white hover:decoration-white">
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
