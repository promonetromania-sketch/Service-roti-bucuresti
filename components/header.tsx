"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { Menu, X, Phone, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"

const navigation = [
  { name: "Acasă", href: "/" },
  { name: "Vulcanizare Auto", href: "/vulcanizare-auto-bucuresti" },
  { name: "Schimb Anvelope", href: "/schimb-anvelope-bucuresti" },
  { name: "Hotel Anvelope", href: "/hotel-anvelope-bucuresti" },
  { name: "Reparații Pană", href: "/reparatii-pana-bucuresti" },
  { name: "Îndreptat Jante", href: "/indreptat-jante-bucuresti" },
  { name: "Echilibrat Roți", href: "/echilibrat-roti-bucuresti" },
  { name: "Contact", href: "/contact" },
]

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    if (!mobileMenuOpen) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [mobileMenuOpen])

  return (
    <header
      className={`sticky top-0 bg-secondary text-secondary-foreground shadow-lg ${mobileMenuOpen ? "z-[100]" : "z-50"}`}
    >
      {/* Top Bar */}
      <div className="hidden md:block bg-primary py-2">
        <div className="container mx-auto px-4 flex items-center justify-center text-sm text-primary-foreground">
          <div className="flex items-center gap-6">
            <a
              href="tel:0724028290"
              data-analytics-location="header_top"
              className="flex items-center gap-2 hover:text-accent transition-colors"
            >
              <Phone className="h-4 w-4" />
              <span>0724 028 290</span>
            </a>
            <span className="flex items-center gap-2">
              <MapPin className="h-4 w-4" />
              <span>4 Locații în București</span>
            </span>
          </div>
        </div>
      </div>

      {/* Main Navigation — xl breakpoint avoids overlap between nav links and CTA */}
      <nav className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between gap-3 lg:h-20">
          {/* Logo */}
          <Link href="/" className="flex min-w-0 shrink-0 items-center gap-2 sm:gap-3">
            <div className="relative h-11 w-11 shrink-0 lg:h-14 lg:w-14">
              <svg viewBox="0 0 100 100" className="w-full h-full">
                {/* Outer tire */}
                <circle cx="50" cy="50" r="48" fill="#1a1a1a" stroke="#333" strokeWidth="2"/>
                {/* Tire tread pattern */}
                <circle cx="50" cy="50" r="44" fill="none" stroke="#444" strokeWidth="6" strokeDasharray="8 4"/>
                {/* Inner rim */}
                <circle cx="50" cy="50" r="32" fill="#2a2a2a" stroke="#555" strokeWidth="2"/>
                {/* Rim details */}
                <circle cx="50" cy="50" r="28" fill="#333"/>
                {/* Center hub */}
                <circle cx="50" cy="50" r="12" fill="#dc2626"/>
                {/* Hub bolts */}
                <circle cx="50" cy="38" r="3" fill="#666"/>
                <circle cx="61" cy="44" r="3" fill="#666"/>
                <circle cx="61" cy="56" r="3" fill="#666"/>
                <circle cx="50" cy="62" r="3" fill="#666"/>
                <circle cx="39" cy="56" r="3" fill="#666"/>
                <circle cx="39" cy="44" r="3" fill="#666"/>
                {/* Spokes */}
                <path d="M50 20 L50 32 M80 50 L68 50 M50 80 L50 68 M20 50 L32 50 M71 29 L60 40 M71 71 L60 60 M29 71 L40 60 M29 29 L40 40" stroke="#555" strokeWidth="4" strokeLinecap="round"/>
              </svg>
            </div>
            <div className="hidden sm:block">
              <p className="font-montserrat text-lg font-bold leading-tight lg:text-xl">Vulcanizare Cafy</p>
              <p className="font-montserrat text-lg font-bold leading-tight lg:text-xl">București</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden min-w-0 flex-1 items-center justify-center gap-0.5 xl:flex">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="rounded-md px-2.5 py-2 text-xs font-medium text-secondary-foreground/90 transition-colors hover:bg-secondary-foreground/5 hover:text-primary lg:px-3 lg:text-sm"
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden shrink-0 items-center xl:flex">
            <Button
              asChild
              size="default"
              className="h-10 bg-primary px-4 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
            >
              <a href="tel:0724028290" data-analytics-location="header_desktop" className="inline-flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0" />
                Sună acum pentru programare
              </a>
            </Button>
          </div>

          {/* Mobile / tablet quick actions */}
          <div className="flex shrink-0 items-center gap-1.5 xl:hidden">
            <a
              href="tel:0724028290"
              data-analytics-location="header_mobile_quick"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-sm transition-[transform,background-color] duration-200 hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-secondary"
              aria-label="Sună acum pentru programare"
            >
              <Phone className="h-4 w-4" />
            </a>
            <button
              type="button"
              className="shrink-0 rounded-md p-2 text-secondary-foreground transition-colors hover:bg-secondary-foreground/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-secondary"
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? "Închide meniul" : "Deschide meniul"}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="max-h-[min(70dvh,calc(100dvh-5rem))] overflow-y-auto overscroll-contain border-t border-secondary-foreground/10 pb-[calc(5.5rem+env(safe-area-inset-bottom,0px))] xl:hidden">
            <div className="flex flex-col gap-1 pt-4">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="px-4 py-3 text-base font-medium text-secondary-foreground/90 hover:text-primary hover:bg-secondary-foreground/5 rounded-md transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <div className="mt-4 px-4">
                <Button asChild className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold">
                  <a href="tel:0724028290" data-analytics-location="header_mobile_menu">
                    <Phone className="h-4 w-4 mr-2" />
                    Sună acum pentru programare
                  </a>
                </Button>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
