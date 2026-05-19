import { hasAnalyticsConsent } from "@/lib/cookie-consent"

export type AnalyticsEventName =
  | "phone_click"
  | "whatsapp_click"
  | "contact_form_submit"
  | "cta_click"
  | "maps_directions_click"
  | "waze_directions_click"

export type AnalyticsEventParams = {
  location?: string
  label?: string
  service?: string
  link_url?: string
}

export function getAnalyticsLocation(element: Element | null): string | undefined {
  if (!element) return undefined
  const host = element.closest<HTMLElement>("[data-analytics-location]")
  return host?.dataset.analyticsLocation
}

export function getAnalyticsLabel(element: Element | null): string | undefined {
  if (!element) return undefined
  const host = element.closest<HTMLElement>("[data-analytics-label]")
  return host?.dataset.analyticsLabel
}

export function trackEvent(name: AnalyticsEventName, params: AnalyticsEventParams = {}) {
  if (typeof window === "undefined" || !hasAnalyticsConsent()) return

  const payload = Object.fromEntries(
    Object.entries(params).filter(([, value]) => value !== undefined && value !== ""),
  )

  if (typeof window.gtag === "function") {
    window.gtag("event", name, payload)
  }

  if (typeof window.clarity === "function") {
    window.clarity("event", name)
    if (payload.location) {
      window.clarity("set", "analytics_location", payload.location)
    }
  }
}

export function trackPhoneClick(params: AnalyticsEventParams = {}) {
  trackEvent("phone_click", params)
}

export function trackWhatsAppClick(params: AnalyticsEventParams = {}) {
  trackEvent("whatsapp_click", params)
}

export function trackContactFormSubmit(params: AnalyticsEventParams = {}) {
  trackEvent("contact_form_submit", params)
}

export function trackCtaClick(params: AnalyticsEventParams = {}) {
  trackEvent("cta_click", params)
}

export function trackMapsDirectionsClick(params: AnalyticsEventParams = {}) {
  trackEvent("maps_directions_click", params)
}

export function trackWazeDirectionsClick(params: AnalyticsEventParams = {}) {
  trackEvent("waze_directions_click", params)
}
