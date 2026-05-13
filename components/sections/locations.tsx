import { LocationCard } from '@/components/location-card'
import { siteLocations } from '@/lib/locations-data'

export function Locations() {
  return (
    <section id="locatii" className="section-y scroll-mt-24 border-t border-border/40 bg-zinc-100/90">
      <div className="container mx-auto min-w-0 px-4">
        <div className="mx-auto mb-7 max-w-2xl text-center lg:mb-9 lg:max-w-3xl">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-primary sm:text-sm">
            Locațiile noastre
          </p>
          <h2 className="font-montserrat mb-2 text-balance text-2xl font-bold tracking-tight text-foreground sm:text-[1.75rem] lg:text-3xl">
            4 puncte de lucru în București
          </h2>
          <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
            Sector 2, Sector 3 și Sector 5 — alege locația cea mai apropiată de tine.
          </p>
        </div>

        <div className="grid min-w-0 gap-4 md:grid-cols-2 md:gap-5 lg:gap-6">
          {siteLocations.map((location, index) => (
            <LocationCard
              key={location.name}
              location={location}
              imagePriority={index === 0}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
