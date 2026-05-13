"use client"

import { type FormEvent, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Send } from "lucide-react"
import { CONTACT_FORM_RECIPIENT_EMAIL } from "@/lib/contact-form"
import { trackContactFormSubmit } from "@/lib/analytics"

const serviceLabels: Record<string, string> = {
  vulcanizare: "Vulcanizare Auto",
  schimb: "Schimb Anvelope",
  hotel: "Hotel Anvelope",
  reparatii: "Reparații pană",
  "indreptare-jante": "Îndreptare jante",
  "echilibrare-roti": "Echilibrare roți",
  altele: "Altele",
}

type FormErrors = {
  name?: string
  phone?: string
  email?: string
  service?: string
  message?: string
}

export function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errors, setErrors] = useState<FormErrors>({})
  const [statusMessage, setStatusMessage] = useState<string | null>(null)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setStatusMessage(null)

    const form = event.currentTarget
    const formData = new FormData(form)
    const name = String(formData.get("name") ?? "").trim()
    const phone = String(formData.get("phone") ?? "").trim()
    const email = String(formData.get("email") ?? "").trim()
    const service = String(formData.get("service") ?? "").trim()
    const message = String(formData.get("message") ?? "").trim()

    const nextErrors: FormErrors = {}
    if (!name) nextErrors.name = "Introduceți numele complet."
    if (!phone) nextErrors.phone = "Introduceți un număr de telefon."
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = "Introduceți o adresă de email validă."
    }
    if (!service) nextErrors.service = "Selectați serviciul dorit."
    if (!message) nextErrors.message = "Completați mesajul."

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      const firstErrorId = (["name", "phone", "email", "service", "message"] as const).find((field) => nextErrors[field])
      if (firstErrorId) {
        const field = form.elements.namedItem(firstErrorId)
        if (field instanceof HTMLElement) {
          field.focus()
          field.scrollIntoView({ behavior: "smooth", block: "center" })
        }
      }
      return
    }

    setErrors({})
    setIsSubmitting(true)

    const serviceLabel = serviceLabels[service] ?? service
    trackContactFormSubmit({ service: serviceLabel, location: "contact_form" })
    const subject = encodeURIComponent("Mesaj formular contact - Vulcanizare Cafy")
    const body = encodeURIComponent(
      [
        `Nume: ${name}`,
        `Telefon: ${phone}`,
        `Email: ${email || "—"}`,
        `Serviciu dorit: ${serviceLabel}`,
        "",
        "Mesaj:",
        message,
      ].join("\n"),
    )

    window.location.href = `mailto:${CONTACT_FORM_RECIPIENT_EMAIL}?subject=${subject}&body=${body}`
    setStatusMessage("Se deschide aplicația de email pentru trimiterea mesajului către office@cafycomserv.ro.")
    setIsSubmitting(false)
  }

  return (
    <Card>
      <CardContent className="p-6 lg:p-8">
        <h2 className="font-montserrat font-bold text-xl text-card-foreground mb-6">
          Trimite-ne un Mesaj
        </h2>
        <p id="contact-form-hint" className="mb-6 text-sm leading-relaxed text-muted-foreground sm:text-base">
          Completează formularul și vei fi redirecționat către emailul office@cafycomserv.ro cu mesajul pregătit.
        </p>
        <form className="space-y-4" onSubmit={handleSubmit} noValidate aria-describedby="contact-form-hint">
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                Nume Complet
              </label>
              <Input
                id="name"
                name="name"
                autoComplete="name"
                required
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? "name-error" : undefined}
                placeholder="Ion Popescu"
              />
              {errors.name ? (
                <p id="name-error" className="mt-2 text-sm text-destructive" role="alert">
                  {errors.name}
                </p>
              ) : null}
            </div>
            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-2">
                Telefon
              </label>
              <Input
                id="phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                required
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={errors.phone ? "phone-error" : undefined}
                placeholder="+40 7XX XXX XXX"
              />
              {errors.phone ? (
                <p id="phone-error" className="mt-2 text-sm text-destructive" role="alert">
                  {errors.phone}
                </p>
              ) : null}
            </div>
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
              Email
            </label>
            <Input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "email-error" : undefined}
              placeholder="email@exemplu.ro"
            />
            {errors.email ? (
              <p id="email-error" className="mt-2 text-sm text-destructive" role="alert">
                {errors.email}
              </p>
            ) : null}
          </div>

          <div>
            <label htmlFor="service" className="block text-sm font-medium text-foreground mb-2">
              Serviciu Dorit
            </label>
            <select
              id="service"
              name="service"
              required
              aria-invalid={Boolean(errors.service)}
              aria-describedby={errors.service ? "service-error" : undefined}
              className="w-full h-10 px-3 rounded-md border border-input bg-background text-foreground focus-visible:border-ring focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
            >
              <option value="">Selectează serviciul</option>
              <option value="vulcanizare">Vulcanizare Auto</option>
              <option value="schimb">Schimb Anvelope</option>
              <option value="hotel">Hotel Anvelope</option>
              <option value="reparatii">Reparații pană</option>
              <option value="indreptare-jante">Îndreptare jante</option>
              <option value="echilibrare-roti">Echilibrare roți</option>
              <option value="altele">Altele</option>
            </select>
            {errors.service ? (
              <p id="service-error" className="mt-2 text-sm text-destructive" role="alert">
                {errors.service}
              </p>
            ) : null}
          </div>

          <div>
            <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
              Mesaj
            </label>
            <textarea
              id="message"
              name="message"
              rows={4}
              required
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? "message-error" : undefined}
              placeholder="Descrieți solicitarea dumneavoastră..."
              className="w-full px-3 py-2 rounded-md border border-input bg-background text-foreground focus-visible:border-ring focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 resize-none"
            />
            {errors.message ? (
              <p id="message-error" className="mt-2 text-sm text-destructive" role="alert">
                {errors.message}
              </p>
            ) : null}
          </div>

          {statusMessage ? (
            <p className="text-sm text-foreground/90" role="status" aria-live="polite">
              {statusMessage}
            </p>
          ) : null}

          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
          >
            <Send className="h-4 w-4 mr-2" />
            Trimite Mesajul
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
