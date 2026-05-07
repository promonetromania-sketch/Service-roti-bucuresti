import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { FloatingContact } from "@/components/floating-contact"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Phone, Mail, MapPin, Clock, Navigation, Send } from "lucide-react"
import Image from "next/image"

export const metadata: Metadata = {
  title: "Contact | Service Roți & Vulcanizare București | 4 Locații",
  description: "Contactează-ne pentru servicii de vulcanizare, schimb anvelope, hotel anvelope. 4 locații în București, Sectoarele 2 și 5. Program Luni-Sâmbătă 08:00-20:00.",
  keywords: "contact vulcanizare bucuresti, locatii service anvelope, program vulcanizare, sector 2, sector 5",
}

const locations = [
  {
    name: "Rahova - Sector 5",
    address: "Strada Antiaeriană 93, Sector 5, București",
    phone: "0724 028 290",
    hours: "Luni - Duminică: 07:00 - 21:30",
    mapUrl: "https://maps.google.com/?q=Strada+Antiaeriana+93+Bucuresti",
  },
  {
    name: "Doamna Ghica - Sector 2",
    address: "Str. Doamna Ghica 235, Sector 2, București",
    phone: "0729 088 920",
    hours: "Luni - Vineri: 07:30 - 21:30 | Sâmbătă - Duminică: 08:00 - 20:00",
    mapUrl: "https://maps.google.com/?q=Strada+Doamna+Ghica+235+Bucuresti",
  },
  {
    name: "Pantelimon - Sector 2",
    address: "Șoseaua Pantelimon 219, Sector 2, București",
    phone: "0771 250 364",
    hours: "Program variabil",
    mapUrl: "https://maps.google.com/?q=Soseaua+Pantelimon+219+Bucuresti",
  },
  {
    name: "Dudești-Pantelimon - Sector 2",
    address: "Șoseaua Dudești-Pantelimon 95, Sector 2, București",
    phone: "0724 028 291",
    hours: "Luni - Vineri: 07:00 - 21:30 | Sâmbătă - Duminică: 08:00 - 20:00",
    mapUrl: "https://maps.google.com/?q=Soseaua+Dudesti+Pantelimon+95+Bucuresti",
  },
]

export default function ContactPage() {
  return (
    <>
      <Header />
      <main>
        {/* Hero Section */}
        <section className="bg-secondary text-secondary-foreground py-16 lg:py-24 relative overflow-hidden">
          <div className="absolute inset-0 opacity-20">
            <Image
              src="/images/page-contact.jpg"
              alt="Contact service anvelope"
              fill
              className="object-cover"
              priority
            />
          </div>
          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-3xl mx-auto text-center">
              <p className="text-primary font-semibold mb-3">Contact</p>
              <h1 className="font-montserrat font-bold text-4xl lg:text-5xl leading-tight mb-6">
                Contactează-ne
              </h1>
              <p className="text-lg text-secondary-foreground/70 leading-relaxed">
                Suntem aici pentru tine! Sună-ne, trimite-ne un mesaj sau vizitează-ne la una 
                dintre cele 4 locații din București.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Info + Form */}
        <section className="py-16 lg:py-24 bg-background">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12">
              {/* Contact Info */}
              <div>
                <h2 className="font-montserrat font-bold text-2xl lg:text-3xl text-foreground mb-6">
                  Informații Contact
                </h2>
                <p className="text-muted-foreground mb-8">
                  Ai întrebări sau vrei să faci o programare? Contactează-ne prin oricare 
                  dintre metodele de mai jos.
                </p>
                
                <div className="space-y-6">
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
              
              {/* Contact Form */}
              <div>
                <Card>
                  <CardContent className="p-6 lg:p-8">
                    <h2 className="font-montserrat font-bold text-xl text-card-foreground mb-6">
                      Trimite-ne un Mesaj
                    </h2>
                    <form className="space-y-6">
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                            Nume Complet
                          </label>
                          <Input id="name" placeholder="Ion Popescu" />
                        </div>
                        <div>
                          <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-2">
                            Telefon
                          </label>
                          <Input id="phone" type="tel" placeholder="+40 7XX XXX XXX" />
                        </div>
                      </div>
                      
                      <div>
                        <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                          Email
                        </label>
                        <Input id="email" type="email" placeholder="email@exemplu.ro" />
                      </div>
                      
                      <div>
                        <label htmlFor="service" className="block text-sm font-medium text-foreground mb-2">
                          Serviciu Dorit
                        </label>
                        <select
                          id="service"
                          className="w-full h-10 px-3 rounded-md border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                        >
                          <option value="">Selectează serviciul</option>
                          <option value="vulcanizare">Vulcanizare Auto</option>
                          <option value="schimb">Schimb Anvelope</option>
                          <option value="hotel">Hotel Anvelope</option>
                          <option value="reparatii">Reparații Pană</option>
                          <option value="altele">Altele</option>
                        </select>
                      </div>
                      
                      <div>
                        <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                          Mesaj
                        </label>
                        <textarea
                          id="message"
                          rows={4}
                          placeholder="Descrieți solicitarea dumneavoastră..."
                          className="w-full px-3 py-2 rounded-md border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none"
                        />
                      </div>
                      
                      <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold">
                        <Send className="h-4 w-4 mr-2" />
                        Trimite Mesajul
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Locations Section */}
        <section id="locatii" className="py-16 lg:py-24 bg-muted scroll-mt-20">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <p className="text-primary font-semibold mb-3">Locații</p>
              <h2 className="font-montserrat font-bold text-3xl lg:text-4xl text-foreground mb-4">
                4 Puncte de Lucru în București
              </h2>
              <p className="text-muted-foreground text-lg">
                Alege locația cea mai apropiată de tine și vino să te ajutăm!
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              {locations.map((location) => (
                <Card key={location.name} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <h3 className="font-montserrat font-semibold text-xl text-card-foreground mb-4">
                      {location.name}
                    </h3>
                    
                    <div className="space-y-3 mb-6">
                      <div className="flex items-start gap-3 text-sm">
                        <MapPin className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                        <span className="text-muted-foreground">{location.address}</span>
                      </div>
                      <div className="flex items-center gap-3 text-sm">
                        <Phone className="h-4 w-4 text-primary shrink-0" />
                        <a href={`tel:${location.phone}`} className="text-muted-foreground hover:text-primary transition-colors">
                          {location.phone}
                        </a>
                      </div>
                      <div className="flex items-center gap-3 text-sm">
                        <Clock className="h-4 w-4 text-primary shrink-0" />
                        <span className="text-muted-foreground">{location.hours}</span>
                      </div>
                    </div>
                    
                    <div className="flex gap-3">
                      <Button asChild className="flex-1 bg-primary hover:bg-primary/90">
                        <a href={`tel:${location.phone}`}>
                          <Phone className="h-4 w-4 mr-2" />
                          Sună
                        </a>
                      </Button>
                      <Button asChild variant="outline" className="flex-1">
                        <a href={location.mapUrl} target="_blank" rel="noopener noreferrer">
                          <Navigation className="h-4 w-4 mr-2" />
                          Navighează
                        </a>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 lg:py-24 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <h2 className="font-montserrat font-bold text-3xl lg:text-4xl mb-6">
              Sună Acum pentru o Programare Rapidă
            </h2>
            <p className="text-xl text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
              Echipa noastră este gata să te ajute. Sună acum sau vino direct la una dintre locații!
            </p>
            <Button asChild size="lg" className="bg-secondary text-secondary-foreground hover:bg-secondary/90 font-semibold h-14 px-8">
              <a href="tel:0724028290">
                <Phone className="h-5 w-5 mr-2" />
                Sună Acum: 0724 028 290
              </a>
            </Button>
          </div>
        </section>
      </main>
      <Footer />
      <FloatingContact />
    </>
  )
}
