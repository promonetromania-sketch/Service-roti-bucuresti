import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { MapPin, Phone, Clock, Navigation } from "lucide-react"

const locations = [
  {
    name: "Rahova - Sector 5",
    address: "Strada Antiaeriană 93, Sector 5, București",
    phone: "0724 028 290",
    hours: "Luni - Duminică: 07:00 - 21:30",
    mapUrl: "https://maps.google.com/?q=Strada+Antiaeriana+93+Bucuresti",
    mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2849.5!2d26.0697!3d44.4097!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDTCsDI0JzM0LjkiTiAyNsKwMDQnMTAuOSJF!5e0!3m2!1sro!2sro!4v1",
  },
  {
    name: "Doamna Ghica - Sector 2",
    address: "Str. Doamna Ghica 235, Sector 2, București",
    phone: "0729 088 920",
    hours: "Luni - Vineri: 07:30 - 21:30 | Sâmbătă - Duminică: 08:00 - 20:00",
    mapUrl: "https://maps.google.com/?q=Strada+Doamna+Ghica+235+Bucuresti",
    mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2847.5!2d26.1297!3d44.4597!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDTCsDI3JzM0LjkiTiAyNsKwMDcnNDYuOSJF!5e0!3m2!1sro!2sro!4v1",
  },
  {
    name: "Pantelimon - Sector 2",
    address: "Șoseaua Pantelimon 219, Sector 2, București",
    phone: "0771 250 364",
    hours: "Program variabil",
    mapUrl: "https://maps.google.com/?q=Soseaua+Pantelimon+219+Bucuresti",
    mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2848.5!2d26.1597!3d44.4397!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDTCsDI2JzIyLjkiTiAyNsKwMDknMzQuOSJF!5e0!3m2!1sro!2sro!4v1",
  },
  {
    name: "Dudești-Pantelimon - Sector 2",
    address: "Șoseaua Dudești-Pantelimon 95, Sector 2, București",
    phone: "0724 028 291",
    hours: "Luni - Vineri: 07:00 - 21:30 | Sâmbătă - Duminică: 08:00 - 20:00",
    mapUrl: "https://maps.google.com/?q=Soseaua+Dudesti+Pantelimon+95+Bucuresti",
    mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2848.8!2d26.1497!3d44.4297!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDTCsDI1JzQ2LjkiTiAyNsKwMDgnNTguOSJF!5e0!3m2!1sro!2sro!4v1",
  },
]

export function Locations() {
  return (
    <section className="py-16 lg:py-24 bg-muted">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 lg:mb-16">
          <p className="text-primary font-semibold mb-3">Locațiile Noastre</p>
          <h2 className="font-montserrat font-bold text-3xl lg:text-4xl text-foreground mb-4 text-balance">
            4 Puncte de Lucru în București
          </h2>
          <p className="text-muted-foreground text-lg">
            Te așteptăm la oricare dintre cele 4 locații ale noastre din Sectoarele 2 și 5. 
            Alege locația cea mai apropiată de tine.
          </p>
        </div>

        {/* Locations Grid */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {locations.map((location) => (
            <Card key={location.name} className="overflow-hidden hover:shadow-lg transition-shadow">
              <CardContent className="p-0">
                <div className="flex flex-col sm:flex-row">
                  {/* Google Maps Embed */}
                  <div className="sm:w-1/3 h-48 sm:h-auto min-h-[180px] relative overflow-hidden">
                    <iframe
                      src={location.mapEmbed}
                      className="absolute inset-0 w-full h-full border-0"
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      title={`Harta ${location.name}`}
                    />
                  </div>
                  
                  {/* Info */}
                  <div className="sm:w-2/3 p-6">
                    <h3 className="font-montserrat font-semibold text-lg text-card-foreground mb-4">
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
                    
                    <Button asChild variant="outline" size="sm" className="w-full sm:w-auto">
                      <a href={location.mapUrl} target="_blank" rel="noopener noreferrer">
                        <Navigation className="h-4 w-4 mr-2" />
                        Navighează
                      </a>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
