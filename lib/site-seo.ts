export const SITE_URL = "https://serviceroti.ro"
export const SITE_NAME = "Vulcanizare Cafy București"
export const SITE_EMAIL = "office@cafycomserv.ro"
export const SITE_PHONE = "+40724028290"
export const SITE_PHONE_DISPLAY = "0724 028 290"
export const SECTORS_LABEL = "Sector 2, Sector 3 și Sector 5"
export const SECTORS_SHORT = "Sectoarele 2, 3 și 5"

export function absoluteUrl(path = "/") {
  return new URL(path, SITE_URL).toString()
}
