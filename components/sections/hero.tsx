import { Button } from "@/components/ui/button"
import { Phone, MapPin, Clock, ArrowRight } from "lucide-react"
import Image from "next/image"

export function Hero() {
  return (
    <section className="relative bg-secondary text-secondary-foreground overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="container mx-auto px-4 py-16 lg:py-24 relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-6 lg:space-y-8">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium">
              <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
              Disponibili acum
            </div>
            
            <h1 className="font-montserrat font-bold text-4xl lg:text-5xl xl:text-6xl leading-tight text-balance">
              Service Anvelope Profesional în{" "}
              <span className="text-primary">București</span>
            </h1>
            
            <p className="text-lg lg:text-xl text-secondary-foreground/70 leading-relaxed max-w-xl">
              Vulcanizare auto, schimb anvelope, hotel anvelope și reparații pană. 
              Servicii rapide și profesionale la 4 locații în Sectoarele 2 și 5.
            </p>

            {/* Quick Info */}
            <div className="flex flex-wrap gap-4 text-sm">
              <div className="flex items-center gap-2 text-secondary-foreground/70">
                <MapPin className="h-4 w-4 text-primary" />
                <span>4 Locații</span>
              </div>
              <div className="flex items-center gap-2 text-secondary-foreground/70">
                <Clock className="h-4 w-4 text-primary" />
                <span>Luni - Duminică: 07:00 - 21:30</span>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-base h-12 px-8">
                <a href="tel:0724028290">
                  <Phone className="h-5 w-5 mr-2" />
                  Sună Acum
                </a>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-secondary-foreground/20 text-secondary-foreground hover:bg-secondary-foreground/5 font-semibold text-base h-12 px-8">
                <a href="/contact#locatii">
                  Vezi Locațiile
                  <ArrowRight className="h-5 w-5 ml-2" />
                </a>
              </Button>
            </div>

            {/* Trust Badges */}
            <div className="flex items-center gap-6 pt-4">
              <div className="text-center">
                <p className="font-montserrat font-bold text-2xl lg:text-3xl text-primary">15+</p>
                <p className="text-xs text-secondary-foreground/60">Ani Experiență</p>
              </div>
              <div className="w-px h-12 bg-secondary-foreground/10" />
              <div className="text-center">
                <p className="font-montserrat font-bold text-2xl lg:text-3xl text-primary">50k+</p>
                <p className="text-xs text-secondary-foreground/60">Clienți Mulțumiți</p>
              </div>
              <div className="w-px h-12 bg-secondary-foreground/10" />
              <div className="text-center">
                <p className="font-montserrat font-bold text-2xl lg:text-3xl text-primary">4</p>
                <p className="text-xs text-secondary-foreground/60">Locații</p>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="relative aspect-[4/3] lg:aspect-square rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="/images/hero-vulcanizare.jpg"
                alt="Service anvelope profesional București"
                fill
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-secondary/60 to-transparent" />
            </div>
            
            {/* Floating Card */}
            <div className="absolute -bottom-6 -left-6 bg-card p-4 rounded-xl shadow-lg border border-border hidden lg:block">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center">
                  <Clock className="h-6 w-6 text-accent-foreground" />
                </div>
                <div>
                  <p className="font-semibold text-card-foreground">Servicii Rapide</p>
                  <p className="text-sm text-muted-foreground">În 30 de minute</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
