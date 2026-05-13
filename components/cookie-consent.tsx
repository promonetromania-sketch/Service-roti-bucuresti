"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"

const COOKIE_KEY = "vulcanizare-cafy-cookie-consent-v1"

type ConsentState = "pending" | "essential" | "all"

export function CookieConsent() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const stored = window.localStorage.getItem(COOKIE_KEY)
    if (!stored) setVisible(true)
  }, [])

  const persistConsent = (value: ConsentState) => {
    window.localStorage.setItem(COOKIE_KEY, value)
    document.documentElement.dataset.analyticsConsent = value === "all" ? "granted" : "denied"
    document.documentElement.dataset.marketingConsent = value === "all" ? "granted" : "denied"
    document.documentElement.dataset.recaptchaConsent = value === "all" ? "granted" : "denied"
    setVisible(false)
  }

  if (!visible) return null

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 rounded-none border border-border border-x-0 border-b-0 bg-card/98 px-3 py-2.5 shadow-[0_-8px_30px_rgba(0,0,0,0.12)] backdrop-blur-md sm:inset-x-auto sm:bottom-4 sm:right-4 sm:left-auto sm:max-w-md sm:rounded-xl sm:border sm:shadow-xl pb-[max(0.5rem,env(safe-area-inset-bottom,0px))]"
      role="dialog"
      aria-label="Preferințe cookie-uri"
    >
      <div className="mx-auto flex max-w-lg flex-col gap-3 sm:mx-0 sm:max-w-none">
        <p className="text-xs leading-snug text-card-foreground">
          Folosim cookie-uri esențiale și, după consimțământ, cookie-uri pentru Google Analytics, Microsoft
          Clarity, Google Ads și reCAPTCHA. Detalii în{" "}
          <Link href="/politica-cookie" className="font-semibold text-primary underline-offset-4 hover:underline">
            Politica de cookie-uri
          </Link>{" "}
          și{" "}
          <Link
            href="/politica-confidentialitate"
            className="font-semibold text-primary underline-offset-4 hover:underline"
          >
            Politica de confidențialitate
          </Link>
          .
        </p>
        <div
          className="hidden"
          aria-hidden
          data-consent-slot="google-analytics"
          data-consent-slot-id="[GA_MEASUREMENT_ID]"
        />
        <div
          className="hidden"
          aria-hidden
          data-consent-slot="microsoft-clarity"
          data-consent-slot-id="[CLARITY_PROJECT_ID]"
        />
        <div className="hidden" aria-hidden data-consent-slot="google-ads" data-consent-slot-id="[GOOGLE_ADS_ID]" />
        <div className="hidden" aria-hidden data-consent-slot="recaptcha" data-consent-slot-id="[RECAPTCHA_SITE_KEY]" />
        <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
          <Button
            type="button"
            size="sm"
            variant="outline"
            className="h-9 shrink-0 px-4 max-sm:w-full"
            onClick={() => persistConsent("essential")}
          >
            Doar esențiale
          </Button>
          <Button
            type="button"
            size="sm"
            className="h-9 shrink-0 bg-primary px-5 text-primary-foreground hover:bg-primary/90 max-sm:w-full"
            onClick={() => persistConsent("all")}
          >
            Accept toate
          </Button>
        </div>
      </div>
    </div>
  )
}
