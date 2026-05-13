"use client"

import { useEffect, useState } from "react"
import {
  CLARITY_PROJECT_ID,
  GA_MEASUREMENT_ID,
  HAS_CLARITY,
  HAS_GA4,
} from "@/lib/analytics-config"
import {
  hasAnalyticsConsent,
  restoreStoredConsent,
  subscribeToConsentChanges,
  updateGoogleConsent,
} from "@/lib/cookie-consent"
import { GoogleAnalyticsLoader, MicrosoftClarityLoader } from "@/components/marketing-analytics-scripts"

export function MarketingAnalytics() {
  const [analyticsEnabled, setAnalyticsEnabled] = useState(false)

  useEffect(() => {
    restoreStoredConsent()
    const storedGranted = hasAnalyticsConsent()
    setAnalyticsEnabled(storedGranted)
    if (storedGranted) {
      updateGoogleConsent("all")
    }

    return subscribeToConsentChanges((value) => {
      setAnalyticsEnabled(value === "all")
    })
  }, [])

  return (
    <>
      {analyticsEnabled && HAS_GA4 ? <GoogleAnalyticsLoader measurementId={GA_MEASUREMENT_ID} /> : null}
      {analyticsEnabled && HAS_CLARITY ? (
        <MicrosoftClarityLoader projectId={CLARITY_PROJECT_ID} />
      ) : null}
    </>
  )
}
