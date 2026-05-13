export const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim() ?? ""
export const CLARITY_PROJECT_ID = process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID?.trim() ?? ""
export const GOOGLE_SITE_VERIFICATION = process.env.GOOGLE_SITE_VERIFICATION?.trim() ?? ""

export const HAS_GA4 = GA_MEASUREMENT_ID.length > 0
export const HAS_CLARITY = CLARITY_PROJECT_ID.length > 0
export const HAS_MARKETING_ANALYTICS = HAS_GA4 || HAS_CLARITY
