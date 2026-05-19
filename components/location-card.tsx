import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { ChevronDown, MapPin, Phone, Clock, Navigation } from 'lucide-react'
import { serviceRotiAsset, type SiteLocation } from '@/lib/locations-data'

type LocationCardProps = {
  location: SiteLocation
  /** prima imagine din listă poate fi prioritizată pe homepage */
  imagePriority?: boolean
}

function toTelHref(phone: string) {
  return `tel:${phone.replace(/[\s.]/g, '')}`
}

export function LocationCard({ location, imagePriority }: LocationCardProps) {
  const photoSrc = serviceRotiAsset(location.photoFile)
  const phoneEntries = location.phone.split(' / ').map((entry) => entry.trim())
  const telHref = toTelHref(phoneEntries[0])

  return (
    <Card className="min-w-0 gap-0 overflow-hidden py-0 shadow-sm ring-1 ring-black/[0.04] transition-[box-shadow,transform] duration-300 hover:-translate-y-px hover:shadow-lg">
      <CardContent className="min-w-0 p-0">
        <div className="relative h-40 w-full shrink-0 overflow-hidden bg-neutral-950 sm:h-44 lg:h-52">
          <Image
            src={photoSrc}
            alt={location.photoAlt}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 360px"
            className="object-cover object-center"
            priority={imagePriority}
            loading={imagePriority ? undefined : 'lazy'}
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 to-transparent" aria-hidden />
        </div>

        <div className="min-w-0 space-y-3 p-4 sm:p-5">
          <h3 className="font-montserrat text-base font-semibold leading-snug text-card-foreground sm:text-lg">
            {location.name}
          </h3>

          <div className="space-y-2 text-[13px] leading-snug sm:text-sm">
            <div className="flex min-w-0 items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <span className="min-w-0 break-words text-muted-foreground">{location.address}</span>
            </div>
            <div className="flex min-w-0 items-start gap-2.5">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <span className="min-w-0 break-words text-muted-foreground">{location.hours}</span>
            </div>
            <div className="flex min-w-0 items-center gap-2.5">
              <Phone className="h-4 w-4 shrink-0 text-primary" />
              <span className="min-w-0 break-words font-medium text-muted-foreground">
                {phoneEntries.map((phone, index) => (
                  <span key={phone}>
                    {index > 0 ? ' / ' : null}
                    <a
                      href={toTelHref(phone)}
                      className="transition-colors hover:text-primary"
                    >
                      {phone}
                    </a>
                  </span>
                ))}
              </span>
            </div>
          </div>

          <div className="grid min-w-0 grid-cols-1 gap-2 sm:grid-cols-2">
            <Button
              asChild
              className="h-10 w-full min-w-0 px-3 text-xs font-semibold whitespace-normal shadow-[0_6px_18px_-8px_rgba(220,38,38,0.55)] transition-[transform,box-shadow] duration-200 hover:-translate-y-px sm:text-sm"
            >
              <a href={telHref} className="inline-flex min-w-0 max-w-full items-center justify-center gap-2">
                <Phone className="h-4 w-4 shrink-0" />
                Sună
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              className="h-10 w-full min-w-0 border-border/80 px-3 text-xs font-semibold whitespace-normal transition-[transform,border-color] duration-200 hover:-translate-y-px hover:border-primary/40 sm:text-sm"
            >
              <a
                href={location.mapUrl}
                data-analytics-location="location_directions"
                data-analytics-label={location.name}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-w-0 max-w-full items-center justify-center gap-2"
              >
                <Navigation className="h-4 w-4 shrink-0" />
                Indicații
              </a>
            </Button>
          </div>
        </div>

        <details className="group/map border-t border-border/70 bg-muted/30">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-2 px-4 py-2.5 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground transition-colors hover:bg-muted/50 hover:text-foreground sm:text-xs [&::-webkit-details-marker]:hidden">
            <span>Hartă interactivă</span>
            <ChevronDown className="size-4 shrink-0 transition-transform duration-300 ease-out group-open/map:rotate-180" />
          </summary>
          <div className="relative h-[11rem] w-full min-w-0 overflow-hidden bg-muted sm:h-[12.5rem]">
            <iframe
              src={location.mapEmbed}
              className="absolute inset-0 size-full border-0"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title={`Hartă ${location.name}`}
            />
          </div>
        </details>
      </CardContent>
    </Card>
  )
}
