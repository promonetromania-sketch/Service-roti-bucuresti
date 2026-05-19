import { Button } from "@/components/ui/button"
import { Phone, ArrowRight } from "lucide-react"
import Link from "next/link"

/** Compact conversion strip pentru homepage — înlocuiește banda roșie foarte înaltă */
export function CTA() {
  return (
    <section
      className="relative overflow-hidden border-t border-black/10 bg-gradient-to-r from-primary via-red-600 to-red-700 py-8 text-primary-foreground sm:py-9 lg:py-10"
      data-analytics-cta="homepage_cta"
      data-analytics-location="homepage_cta"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        aria-hidden
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-1/2 bg-gradient-to-l from-black/15 to-transparent" aria-hidden />

      <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-start gap-5 px-4 md:flex-row md:items-center md:justify-between md:gap-8 lg:gap-10">
        <div className="max-w-xl">
          <h2 className="font-montserrat text-xl font-bold leading-snug tracking-tight text-balance sm:text-2xl lg:text-[1.65rem]">
            Ai nevoie de programare sau drum liber urgent?
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed text-primary-foreground/88 sm:text-[15px]">
            Sună acum sau deschide harta — suntem în Sector 2, Sector 3 și Sector 5 București, în fiecare zi.
          </p>
        </div>

        <div className="flex w-full flex-col gap-2.5 sm:max-w-md sm:flex-row sm:flex-wrap md:w-auto md:flex-nowrap">
          <Button
            asChild
            size="lg"
            className="h-11 min-h-11 flex-1 border border-black/10 bg-zinc-950 px-5 text-sm font-semibold text-white shadow-[0_6px_20px_rgba(0,0,0,0.28)] transition-[transform,box-shadow] duration-200 hover:-translate-y-px hover:bg-zinc-900 hover:shadow-[0_10px_28px_rgba(0,0,0,0.35)] sm:flex-none"
          >
            <a href="tel:0729088920" className="inline-flex items-center justify-center gap-2">
              <Phone className="h-4 w-4 shrink-0" />
              <span className="whitespace-nowrap">0729 088 920</span>
            </a>
          </Button>
          <Button
            asChild
            size="lg"
            className="h-11 min-h-11 flex-1 border-2 border-white/85 bg-white px-5 text-sm font-semibold text-zinc-950 shadow-sm transition-[transform,background-color] duration-200 hover:-translate-y-px hover:bg-white/95 sm:flex-none"
          >
            <Link href="/contact#locatii" className="inline-flex items-center justify-center gap-2">
              <span className="whitespace-nowrap">Locații</span>
              <ArrowRight className="h-4 w-4 shrink-0" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}

export type PageCTAStripProps = {
  title: string
  description?: string
  primaryLabel?: string
  secondaryLabel?: string
  secondaryHref?: string
}

/** Bandă finală compactă pentru pagini de servicii / contact */
export function PageCTAStrip({
  title,
  description,
  primaryLabel = "0729 088 920",
  secondaryLabel = "Locații",
  secondaryHref = "/contact#locatii",
}: PageCTAStripProps) {
  return (
    <section
      className="relative overflow-hidden border-t border-black/10 bg-gradient-to-r from-primary via-red-600 to-red-700 py-7 text-primary-foreground sm:py-8 lg:py-9"
      data-analytics-cta="page_cta"
      data-analytics-location="page_cta"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 w-px bg-white/15" aria-hidden />
      <div className="relative z-10 mx-auto flex max-w-6xl flex-col gap-4 px-4 md:flex-row md:items-center md:justify-between md:gap-8">
        <div className="max-w-xl">
          <h2 className="font-montserrat text-lg font-bold leading-snug tracking-tight text-balance sm:text-xl">
            {title}
          </h2>
          {description ? (
            <p className="mt-1 text-sm leading-relaxed text-primary-foreground/85">{description}</p>
          ) : null}
        </div>
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <Button
            asChild
            size="lg"
            className="h-11 border border-black/10 bg-zinc-950 px-5 text-sm font-semibold text-white shadow-[0_6px_18px_rgba(0,0,0,0.28)] transition-[transform,box-shadow] duration-200 hover:-translate-y-px hover:bg-zinc-900 sm:min-w-[11rem]"
          >
            <a href="tel:0729088920" className="inline-flex items-center justify-center gap-2">
              <Phone className="h-4 w-4 shrink-0" />
              {primaryLabel}
            </a>
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="h-11 border-2 border-white/85 bg-transparent px-5 text-sm font-semibold text-white backdrop-blur-[2px] transition-[transform,background-color] duration-200 hover:-translate-y-px hover:bg-white hover:text-zinc-950 sm:min-w-[10rem]"
          >
            <Link href={secondaryHref}>{secondaryLabel}</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
