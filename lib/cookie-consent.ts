export const CONSENT_STORAGE_KEY = "vulcanizare-cafy-cookie-consent-v1"
export const CONSENT_CHANGE_EVENT = "vulcanizare-cafy-consent-change"

export type ConsentValue = "essential" | "all"

export function isConsentValue(value: string | null | undefined): value is ConsentValue {
  return value === "essential" || value === "all"
}

export function getStoredConsent(): ConsentValue | null {
  if (typeof window === "undefined") return null
  const stored = window.localStorage.getItem(CONSENT_STORAGE_KEY)
  return isConsentValue(stored) ? stored : null
}

export function hasAnalyticsConsent(): boolean {
  return getStoredConsent() === "all"
}

export function applyConsentToDocument(value: ConsentValue) {
  const granted = value === "all"
  document.documentElement.dataset.analyticsConsent = granted ? "granted" : "denied"
  document.documentElement.dataset.marketingConsent = granted ? "granted" : "denied"
  document.documentElement.dataset.recaptchaConsent = granted ? "granted" : "denied"
}

export function updateGoogleConsent(value: ConsentValue) {
  if (typeof window.gtag !== "function") return

  window.gtag("consent", "update", {
    analytics_storage: value === "all" ? "granted" : "denied",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  })
}

export function persistConsent(value: ConsentValue) {
  window.localStorage.setItem(CONSENT_STORAGE_KEY, value)
  applyConsentToDocument(value)
  updateGoogleConsent(value)
  window.dispatchEvent(new CustomEvent<ConsentValue>(CONSENT_CHANGE_EVENT, { detail: value }))
}

export function subscribeToConsentChanges(listener: (value: ConsentValue) => void) {
  const handler = (event: Event) => {
    const detail = (event as CustomEvent<ConsentValue>).detail
    if (isConsentValue(detail)) listener(detail)
  }

  window.addEventListener(CONSENT_CHANGE_EVENT, handler)
  return () => window.removeEventListener(CONSENT_CHANGE_EVENT, handler)
}

export function restoreStoredConsent() {
  const stored = getStoredConsent()
  if (!stored) return
  applyConsentToDocument(stored)
}
