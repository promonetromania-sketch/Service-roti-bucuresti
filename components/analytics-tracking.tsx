"use client"

import { useEffect } from "react"
import {
  getAnalyticsLabel,
  getAnalyticsLocation,
  trackCtaClick,
  trackMapsDirectionsClick,
  trackPhoneClick,
  trackWazeDirectionsClick,
  trackWhatsAppClick,
} from "@/lib/analytics"
import { hasAnalyticsConsent, subscribeToConsentChanges } from "@/lib/cookie-consent"

function handleTrackedClick(event: MouseEvent) {
  if (!hasAnalyticsConsent()) return

  const target = event.target
  if (!(target instanceof Element)) return

  const anchor = target.closest("a")
  if (!anchor) return

  const href = anchor.getAttribute("href") ?? ""
  const location = getAnalyticsLocation(anchor) ?? getAnalyticsLocation(target) ?? "unknown"
  const label =
    getAnalyticsLabel(anchor) ??
    getAnalyticsLabel(target) ??
    anchor.getAttribute("aria-label") ??
    anchor.textContent?.trim().slice(0, 80) ??
    undefined

  if (href.startsWith("tel:")) {
    trackPhoneClick({ location, label, link_url: href })
    return
  }

  if (href.includes("wa.me") || href.includes("api.whatsapp.com")) {
    trackWhatsAppClick({ location, label, link_url: href })
    return
  }

  if (href.includes("waze.com")) {
    trackWazeDirectionsClick({ location, label, link_url: href })
    return
  }

  if (
    href.includes("google.com/maps") ||
    href.includes("maps.google.com") ||
    href.includes("maps.app.goo.gl") ||
    href.includes("goo.gl/maps")
  ) {
    trackMapsDirectionsClick({ location, label, link_url: href })
    return
  }

  const ctaHost = anchor.closest<HTMLElement>("[data-analytics-cta]")
  if (ctaHost) {
    trackCtaClick({
      location: ctaHost.dataset.analyticsLocation ?? location,
      label: ctaHost.dataset.analyticsCta ?? label,
      link_url: href || undefined,
    })
  }
}

export function AnalyticsTracking() {
  useEffect(() => {
    document.addEventListener("click", handleTrackedClick)
    return () => document.removeEventListener("click", handleTrackedClick)
  }, [])

  useEffect(() => subscribeToConsentChanges(() => undefined), [])

  return null
}
