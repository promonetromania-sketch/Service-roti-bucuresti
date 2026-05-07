import { Card, CardContent } from "@/components/ui/card"
import { Star, Quote } from "lucide-react"

const testimonials = [
  {
    name: "Alexandru Popescu",
    location: "Sector 2",
    rating: 5,
    text: "Servicii excelente! Am schimbat anvelopele în mai puțin de 20 de minute. Echipa este profesionistă și prietenoasă. Recomand cu încredere!",
  },
  {
    name: "Maria Ionescu",
    location: "Sector 5",
    rating: 5,
    text: "Folosesc serviciul de hotel anvelope de 3 ani. Totul este întotdeauna în regulă, anvelopele sunt păstrate în condiții perfecte.",
  },
  {
    name: "Andrei Dumitrescu",
    location: "Sector 2",
    rating: 5,
    text: "Am avut o pană pe drum și m-au ajutat foarte rapid. Prețuri corecte și muncă de calitate. Mulțumesc!",
  },
  {
    name: "Elena Georgescu",
    location: "Sector 5",
    rating: 5,
    text: "Cel mai bun service de vulcanizare din zonă. Merg aici de ani de zile și nu m-am dezamăgit niciodată.",
  },
]

export function Testimonials() {
  return (
    <section className="py-16 lg:py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 lg:mb-16">
          <p className="text-primary font-semibold mb-3">Testimoniale</p>
          <h2 className="font-montserrat font-bold text-3xl lg:text-4xl text-foreground mb-4 text-balance">
            Ce Spun Clienții Noștri
          </h2>
          <p className="text-muted-foreground text-lg">
            Satisfacția clienților este prioritatea noastră. 
            Iată ce spun cei care ne-au ales.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="relative overflow-hidden hover:shadow-lg transition-shadow">
              <CardContent className="p-6 lg:p-8">
                {/* Quote Icon */}
                <Quote className="absolute top-4 right-4 h-12 w-12 text-primary/10" />
                
                {/* Rating */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-accent text-accent" />
                  ))}
                </div>
                
                {/* Text */}
                <p className="text-muted-foreground leading-relaxed mb-6 relative z-10">
                  &ldquo;{testimonial.text}&rdquo;
                </p>
                
                {/* Author */}
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center">
                    <span className="font-semibold text-secondary-foreground">
                      {testimonial.name.split(" ").map(n => n[0]).join("")}
                    </span>
                  </div>
                  <div>
                    <p className="font-semibold text-card-foreground">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.location}</p>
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
