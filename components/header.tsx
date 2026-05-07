"use client"

import Link from "next/link"
import { useState } from "react"
import { Menu, X, Phone, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"

const navigation = [
  { name: "Acasă", href: "/" },
  { name: "Vulcanizare Auto", href: "/vulcanizare-auto" },
  { name: "Schimb Anvelope", href: "/schimb-anvelope" },
  { name: "Hotel Anvelope", href: "/hotel-anvelope" },
  { name: "Reparații Pană", href: "/reparatii-pana" },
  { name: "Contact", href: "/contact" },
]

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-secondary text-secondary-foreground shadow-lg">
      {/* Top Bar */}
      <div className="hidden md:block bg-primary py-2">
        <div className="container mx-auto px-4 flex items-center justify-center text-sm text-primary-foreground">
          <div className="flex items-center gap-6">
            <a href="tel:0724028290" className="flex items-center gap-2 hover:text-accent transition-colors">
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

      {/* Main Navigation */}
      <nav className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <div className="w-12 h-12 lg:w-14 lg:h-14 relative">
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
              <p className="font-montserrat font-bold text-lg lg:text-xl leading-tight">Service Roți</p>
              <p className="text-xs lg:text-sm text-secondary-foreground/70">Vulcanizare București</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="px-4 py-2 text-sm font-medium text-secondary-foreground/90 hover:text-primary transition-colors rounded-md hover:bg-secondary-foreground/5"
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden lg:flex items-center gap-4">
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold">
              <a href="tel:0724028290">
                <Phone className="h-4 w-4 mr-2" />
                Sună Acum
              </a>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            className="lg:hidden p-2 text-secondary-foreground"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="lg:hidden pb-4 border-t border-secondary-foreground/10">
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
                  <a href="tel:0724028290">
                    <Phone className="h-4 w-4 mr-2" />
                    Sună Acum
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
