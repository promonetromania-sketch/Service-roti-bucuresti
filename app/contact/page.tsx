import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { FloatingContact } from "@/components/floating-contact"
import { ContactForm } from "@/components/contact-form"
import { Button } from "@/components/ui/button"
import { Phone, Mail, Clock, MessageCircle } from "lucide-react"
import Image from "next/image"
import { LocationCard } from "@/components/location-card"
import { siteLocations } from "@/lib/locations-data"
import { absoluteUrl } from "@/lib/site-seo"
import { PageCTAStrip } from "@/components/sections/cta"

export const metadata: Metadata = {
  title: "Contact Vulcanizare București | 4 locații Sector 2, Sector 3 și Sector 5",
  description:
    "Contact rapid pentru vulcanizare București, schimb anvelope, hotel anvelope și reparații pană. 4 locații în Sector 2, Sector 3 și Sector 5, cu navigare Google Maps.",
  keywords:
    "contact vulcanizare bucuresti, locatii service anvelope, program vulcanizare, sector 2, sector 3, sector 5",
  alternates: {
    canonical: absoluteUrl("/contact"),
  },
  openGraph: {
    title: "Contact Vulcanizare București | 4 locații",
    description:
      "Vezi cea mai apropiată locație și contactează rapid service-ul de anvelope din București.",
    url: absoluteUrl("/contact"),
    images: ["/service-roti-bucuresti/images/page-contact.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Vulcanizare Cafy București",
    description: "Sună acum sau navighează rapid către cea mai apropiată locație.",
    images: ["/service-roti-bucuresti/images/page-contact.jpg"],
  },
}

export default function ContactPage() {
  return (
    <>
      <Header />
      <main id="page-main">
        <section className="section-y relative overflow-hidden bg-secondary text-secondary-foreground">
          <div className="absolute inset-0 opacity-20">
            <Image
              src="/service-roti-bucuresti/images/page-contact.jpg"
              alt="Contact service anvelope"
              fill
              sizes="100vw"
              className="object-cover"
              priority
            />
          </div>
          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-3xl mx-auto text-center">
              <p className="text-primary font-semibold mb-3">Contact</p>
              <h1 className="font-montserrat mb-4 text-3xl font-bold leading-tight tracking-tight text-balance sm:text-4xl lg:text-[2.5rem]">
                Contactează-ne
              </h1>
              <p className="text-base leading-relaxed text-secondary-foreground/72 sm:text-lg">
                Suntem aici pentru tine! Sună-ne, trimite-ne un mesaj sau vizitează-ne la una
                dintre cele 4 locații din București.
              </p>
            </div>
          </div>
        </section>

        <section className="section-y bg-background">
          <div className="container mx-auto px-4">
            <div className="grid gap-8 lg:grid-cols-2 lg:gap-10">
              <div>
                <h2 className="font-montserrat mb-4 text-xl font-bold text-foreground sm:text-2xl lg:text-[1.65rem]">
                  Informații Contact
                </h2>
                <p className="mb-6 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  Ai întrebări sau vrei să faci o programare? Contactează-ne prin oricare
                  dintre metodele de mai jos.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                  <Button asChild className="h-12 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold">
                    <a href="tel:0724028290" data-analytics-location="contact_hero_phone">
                      <Phone className="h-4 w-4 mr-2" />
                      Sună acum pentru programare
                    </a>
                  </Button>
                  <Button asChild variant="outline" className="h-12 font-semibold">
                    <a
                      href="https://wa.me/40724028290"
                      data-analytics-location="contact_hero_whatsapp"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MessageCircle className="h-4 w-4 mr-2" />
                      WhatsApp rapid
                    </a>
                  </Button>
                </div>

                <div className="space-y-5">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
                      <Phone className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">Telefon Principal</h3>
                      <a href="tel:0724028290" className="text-muted-foreground hover:text-primary transition-colors">
                        0724 028 290
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
                      <Mail className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">Email</h3>
                      <a href="mailto:office@cafycomserv.ro" className="text-muted-foreground hover:text-primary transition-colors">
                        office@cafycomserv.ro
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
                      <Clock className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">Program</h3>
                      <p className="text-muted-foreground">Luni - Duminică: 07:00 - 21:30</p>
                      <p className="text-muted-foreground text-sm">(program variabil pe locații)</p>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <ContactForm />
              </div>
            </div>
          </div>
        </section>

        <section id="locatii" className="section-y scroll-mt-28 bg-zinc-100/90">
          <div className="container mx-auto px-4">
            <div className="mx-auto mb-8 max-w-3xl text-center lg:mb-9">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-primary sm:text-sm">
                Locații
              </p>
              <h2 className="font-montserrat mb-2 text-2xl font-bold tracking-tight text-foreground sm:text-[1.75rem] lg:text-3xl">
                4 Puncte de Lucru în București
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                Alege locația cea mai apropiată de tine și vino să te ajutăm!
              </p>
            </div>

            <div className="grid min-w-0 gap-4 md:grid-cols-2 md:gap-5">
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

        <PageCTAStrip
          title="Programare rapidă sau întrebări?"
          description="Un apel scurt și confirmă timpul și locația optimă."
          primaryLabel="0724 028 290"
        />
      </main>
      <Footer />
      <FloatingContact />
    </>
  )
}
