import { Button } from "@/components/ui/button"
import { Phone, MapPin, Clock } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

/** Fișier în public/images/ — folosit doar în hero homepage */
const HOME_HERO_IMAGE_SRC = "/images/vulcanizare auto bucuresti.jpg"

export function Hero() {
  return (
    <>
      <link rel="preload" as="image" href={encodeURI(HOME_HERO_IMAGE_SRC)} fetchPriority="high" />
      <section className="relative isolate w-full overflow-hidden bg-zinc-950">
        <div className="pointer-events-none absolute inset-0">
          <Image
            src={HOME_HERO_IMAGE_SRC}
            alt="Vulcanizare Cafy București"
            fill
            priority
            fetchPriority="high"
            sizes="100vw"
            className="object-cover object-[center_42%] sm:object-[center_36%] lg:object-[center_32%] xl:object-[center_30%]"
          />
        </div>

        <div
          className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-black/58 via-black/42 to-black/62 lg:bg-[linear-gradient(105deg,rgba(0,0,0,0.68)_0%,rgba(0,0,0,0.42)_42%,rgba(0,0,0,0.34)_100%)]"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-black/45 via-transparent to-black/38 lg:to-black/26"
          aria-hidden
        />

        <div className="relative z-[2] flex min-h-[min(56vh,680px)] w-full min-w-0 flex-col justify-center px-4 pb-10 pt-14 sm:min-h-[min(58vh,720px)] sm:px-6 sm:pb-11 sm:pt-16 lg:min-h-[min(72vh,800px)] lg:justify-end lg:px-8 lg:pb-14 lg:pt-20 xl:px-11 xl:pb-16">
          <div className="relative mx-auto w-full max-w-xl space-y-5 lg:mx-0 lg:max-w-none lg:space-y-6 xl:max-w-2xl">
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-md sm:text-xs">
              <span className="motion-safe-pulse size-1.5 animate-pulse rounded-full bg-primary shadow-[0_0_0_3px_rgba(220,38,38,0.25)]" />
              Disponibili acum
            </div>

            <h1 className="font-montserrat text-balance text-[2rem] font-bold leading-[1.12] tracking-tight text-white drop-shadow-[0_2px_24px_rgba(0,0,0,0.55)] sm:text-[2.125rem] lg:text-4xl xl:text-[2.75rem]">
              Vulcanizare Cafy București — servicii rapide pentru anvelope și roți
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-white/92 drop-shadow-md lg:text-lg lg:leading-relaxed">
              Vulcanizare profesională, schimb anvelope, reparații pană, hotel anvelope, îndreptat jante și echilibrare roți în Sector 2, Sector 3 și Sector 5 București.
            </p>

            <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-white/92 drop-shadow-sm">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 shrink-0 text-primary" />
                <span>4 locații</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 shrink-0 text-primary" />
                <span>Luni–Duminică · 07:00–21:30</span>
              </div>
            </div>

            <div className="flex flex-col gap-2.5 pt-1 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
              <Button
                asChild
                size="lg"
                className="h-12 min-w-[200px] justify-center border border-red-400/30 bg-primary px-5 text-center text-[15px] font-semibold text-white shadow-[0_8px_28px_rgba(0,0,0,0.35)] transition-[transform,box-shadow,background-color] duration-200 hover:-translate-y-0.5 hover:bg-red-700 hover:text-white hover:shadow-[0_14px_40px_rgba(220,38,38,0.38)] active:translate-y-0 sm:h-[52px] sm:w-auto"
              >
                <a href="tel:0724028290" data-analytics-location="hero">
                  <Phone className="mr-2 h-[18px] w-[18px] shrink-0" />
                  Sună pentru programare
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="h-12 min-w-[200px] justify-center border border-white/25 bg-white/12 px-5 text-center text-[15px] font-semibold text-white shadow-[0_6px_22px_rgba(0,0,0,0.38)] backdrop-blur-md transition-[transform,background-color,border-color] duration-200 hover:-translate-y-0.5 hover:border-white/60 hover:bg-white hover:text-zinc-950 active:translate-y-0 sm:h-[52px] sm:w-auto"
              >
                <Link href="/contact#locatii">Vezi locațiile</Link>
              </Button>
            </div>

            <div className="rounded-2xl border border-white/18 bg-black/35 p-4 shadow-[0_12px_40px_rgba(0,0,0,0.35)] backdrop-blur-md sm:p-5 lg:max-w-xl">
              <div className="grid grid-cols-3 gap-3 divide-x divide-white/15 text-white">
                <div className="px-2 text-center first:pl-0 last:pr-0">
                  <p className="font-montserrat text-xl font-bold tabular-nums text-primary drop-shadow-sm sm:text-2xl">
                    15+
                  </p>
                  <p className="mt-0.5 text-[11px] font-medium text-white/75">ani experiență</p>
                </div>
                <div className="px-2 text-center">
                  <p className="font-montserrat text-xl font-bold tabular-nums text-primary drop-shadow-sm sm:text-2xl">
                    50k+
                  </p>
                  <p className="mt-0.5 text-[11px] font-medium text-white/75">clienți mulțumiți</p>
                </div>
                <div className="px-2 text-center">
                  <p className="font-montserrat text-xl font-bold tabular-nums text-primary drop-shadow-sm sm:text-2xl">
                    4
                  </p>
                  <p className="mt-0.5 text-[11px] font-medium text-white/75">locații active</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
