import Link from "next/link"
import { Phone, Mail, MapPin, Clock } from "lucide-react"

const navigation = {
  servicii: [
    { name: "Vulcanizare Auto", href: "/vulcanizare-auto-bucuresti" },
    { name: "Schimb Anvelope", href: "/schimb-anvelope-bucuresti" },
    { name: "Hotel Anvelope", href: "/hotel-anvelope-bucuresti" },
    { name: "Reparații Pană", href: "/reparatii-pana-bucuresti" },
    { name: "Îndreptat Jante", href: "/indreptat-jante-bucuresti" },
    { name: "Echilibrat Roți", href: "/echilibrat-roti-bucuresti" },
  ],
  companie: [
    { name: "Vino Direct Fără Programare", href: "/contact#locatii" },
    { name: "Locații", href: "/contact#locatii" },
    { name: "Contact", href: "/contact" },
  ],
}

export function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container mx-auto px-4 py-9 lg:py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-7 lg:gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 relative">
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
              <div>
                <p className="font-montserrat text-lg font-bold leading-tight">Vulcanizare Cafy</p>
                <p className="font-montserrat text-lg font-bold leading-tight">București</p>
              </div>
            </Link>
            <p className="text-secondary-foreground/70 text-sm leading-relaxed mb-4">
              Service anvelope profesional în București, cu vulcanizări în Sector 5, zona Rahova, în Sector 2, zonele Pantelimon și Doamna Ghica - Colentina, și în Sector 3, zona Dudești Pantelimon - Republica. Oferim servicii complete de vulcanizare, schimb anvelope, hotel anvelope, reparații pană, îndreptare jante și echilibrare roți.
            </p>
          </div>

          {/* Servicii */}
          <div>
            <h3 className="font-montserrat font-semibold text-lg mb-4">Servicii</h3>
            <ul className="space-y-3">
              {navigation.servicii.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-secondary-foreground/70 hover:text-primary transition-colors text-sm"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Companie */}
          <div>
            <h3 className="font-montserrat font-semibold text-lg mb-4">Companie</h3>
            <ul className="space-y-3">
              {navigation.companie.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-secondary-foreground/70 hover:text-primary transition-colors text-sm"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-montserrat font-semibold text-lg mb-4">Contact</h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="tel:0729088920"
                  data-analytics-location="footer"
                  className="flex items-center gap-2 text-secondary-foreground/70 hover:text-primary transition-colors text-sm"
                >
                  <Phone className="h-4 w-4 text-primary" />
                  <span>0729 088 920</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:office@cafycomserv.ro"
                  className="flex items-center gap-2 text-secondary-foreground/70 hover:text-primary transition-colors text-sm"
                >
                  <Mail className="h-4 w-4 text-primary" />
                  <span>office@cafycomserv.ro</span>
                </a>
              </li>
              <li className="flex items-start gap-2 text-secondary-foreground/70 text-sm">
                <MapPin className="h-4 w-4 text-primary mt-0.5" />
                <span>4 Locații în București<br />Sectoarele 2, 3 și 5</span>
              </li>
              <li className="flex items-start gap-2 text-secondary-foreground/70 text-sm">
                <Clock className="h-4 w-4 text-primary mt-0.5" />
                <span>Luni - Duminică<br />07:00 - 21:30</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-secondary-foreground/10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-secondary-foreground/60 text-sm">
              © {new Date().getFullYear()} Vulcanizare Cafy București. Toate drepturile rezervate.
              <span className="block md:inline md:before:content-['·'] md:before:mx-1.5">
                Site realizat de{" "}
                <a
                  href="https://promonet.ro/realizare-site-uri"
                  target="_blank"
                  rel="noopener"
                  className="hover:text-secondary-foreground transition-colors"
                >
                  PromoNet
                </a>
              </span>
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 md:gap-6">
              <Link
                href="/politica-confidentialitate"
                className="text-secondary-foreground/60 hover:text-primary transition-colors text-sm"
              >
                Politica de Confidențialitate
              </Link>
              <Link
                href="/politica-cookie"
                className="text-secondary-foreground/60 hover:text-primary transition-colors text-sm"
              >
                Politica de Cookie-uri
              </Link>
              <Link
                href="/termeni-conditii"
                className="text-secondary-foreground/60 hover:text-primary transition-colors text-sm"
              >
                Termeni și Condiții
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
