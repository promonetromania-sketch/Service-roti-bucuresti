import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

const services = [
  {
    image: "/service-roti-bucuresti/images/vulcanizare-service.jpg",
    title: "Vulcanizare Auto",
    description: "Servicii complete de vulcanizare pentru toate tipurile de anvelope. Echipamente moderne și tehnicieni experimentați.",
    href: "/vulcanizare-auto-bucuresti",
    features: ["Vulcanizare la cald", "Vulcanizare la rece", "Reparații profesionale"],
  },
  {
    image: "/service-roti-bucuresti/images/echilibrare-roti.jpg",
    title: "Schimb Anvelope",
    description: "Schimb rapid de anvelope sezoniere. Montare, demontare și echilibrare roți cu echipamente de ultimă generație.",
    href: "/schimb-anvelope-bucuresti",
    features: ["Montare & Demontare", "Echilibrare roți", "Verificare presiune"],
  },
  {
    image: "/service-roti-bucuresti/images/hotel-anvelope.jpg",
    title: "Hotel Anvelope",
    description: "Depozitare sigură pentru anvelopele tale sezoniere. Condiții optime de stocare și identificare rapidă.",
    href: "/hotel-anvelope-bucuresti",
    features: ["Depozitare securizată", "Condiții optime", "Prețuri accesibile"],
  },
  {
    image: "/service-roti-bucuresti/images/reparatie-pana.jpg",
    title: "Reparații Pană",
    description: "Reparații rapide pentru pană. Intervenție promptă și soluții profesionale pentru a te readuce pe drum.",
    href: "/reparatii-pana-bucuresti",
    features: ["Intervenție rapidă", "Reparații durabile", "Toate tipurile de pană"],
  },
  {
    image: "/images/indreptat-jante/indreptat-jante-bucuresti-hero.webp.jpg",
    title: "Îndreptat Jante",
    description:
      "Corectare deformări la jante aliaj sau tablă, cu echipamente dedicate. Reduce vibrațiile la volan și protejează anvelopele.",
    href: "/indreptat-jante-bucuresti",
    features: ["Jante aliaj & tablă", "Diagnostic clar", "Lucrare atentă"],
  },
  {
    image: "/images/echilibrare roti/echilibrat-roti-sector-2.webp.jpg",
    title: "Echilibrat Roți",
    description:
      "Echilibrare statică și dinamică pentru confort la drum și uzină uniformă. Ideal după montare sau la vibrații la anumite viteze.",
    href: "/echilibrat-roti-bucuresti",
    features: ["Echilibrare dinamică", "Confort la viteză", "Verificare roată"],
  },
]

export function Services() {
  return (
    <section className="section-y relative border-t border-border/40 bg-gradient-to-b from-white via-white to-zinc-50/80">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-zinc-100/40 to-transparent" aria-hidden />
      <div className="container relative mx-auto px-4">
        <div className="mx-auto mb-7 max-w-2xl text-center lg:mb-9 lg:max-w-3xl">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-primary sm:text-sm">
            Serviciile noastre
          </p>
          <h2 className="font-montserrat mb-2 text-balance text-2xl font-bold tracking-tight text-foreground sm:text-[1.75rem] lg:text-3xl">
            Soluții complete pentru anvelopele tale
          </h2>
          <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
            De la vulcanizare și schimb anvelope până la depozitare și reparații de urgență.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-5">
          {services.map((service) => (
            <Card
              key={service.title}
              className="group flex h-full flex-col overflow-hidden border-border/70 bg-card/90 shadow-sm ring-1 ring-black/[0.03] transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-0.5 hover:border-primary/35 hover:shadow-[0_16px_40px_-24px_rgba(0,0,0,0.35)]"
            >
              <div className="relative aspect-[16/10] shrink-0 overflow-hidden">
                <Image
                  src={encodeURI(service.image)}
                  alt={service.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-[transform,filter] duration-500 ease-out group-hover:scale-[1.04] group-hover:brightness-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/72 via-black/15 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/55 to-transparent opacity-90" aria-hidden />
                <h3 className="absolute bottom-3 left-3 right-3 font-montserrat text-lg font-semibold leading-tight text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.65)]">
                  {service.title}
                </h3>
              </div>

              <CardContent className="flex flex-1 flex-col p-4 pt-4">
                <p className="mb-3 flex-1 text-[13px] leading-relaxed text-muted-foreground sm:text-sm">
                  {service.description}
                </p>

                <ul className="mb-4 space-y-1.5">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-[13px] text-muted-foreground">
                      <span className="size-1 shrink-0 rounded-full bg-primary shadow-[0_0_0_2px_rgba(220,38,38,0.15)]" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <Button
                  asChild
                  variant="ghost"
                  className="group/btn mt-auto h-auto justify-start p-0 text-sm font-semibold text-primary hover:bg-transparent hover:text-primary/85"
                >
                  <Link href={service.href}>
                    <span>Află mai multe</span>
                    <ArrowRight className="ml-2 inline h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
