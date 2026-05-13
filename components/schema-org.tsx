import { HOME_HERO_IMAGE, siteLocations } from "@/lib/locations-data"
import { SITE_EMAIL, SITE_ICON_PATH, SITE_NAME, SITE_PHONE, SITE_URL } from "@/lib/site-seo"

const SCHEMA_IMAGE = `${SITE_URL}${HOME_HERO_IMAGE}`
const ORGANIZATION_ID = `${SITE_URL}/#organization`
const WEBSITE_ID = `${SITE_URL}/#website`
const LOCAL_BUSINESS_ID = `${SITE_URL}/#localbusiness`

const AREA_SERVED = [
  { "@type": "City", name: "București" },
  { "@type": "AdministrativeArea", name: "Sector 2 București" },
  { "@type": "AdministrativeArea", name: "Sector 3 București" },
  { "@type": "AdministrativeArea", name: "Sector 5 București" },
  { "@type": "Place", name: "Pantelimon" },
  { "@type": "Place", name: "Doamna Ghica" },
  { "@type": "Place", name: "Colentina" },
  { "@type": "Place", name: "Dudești-Pantelimon" },
  { "@type": "Place", name: "Republica" },
  { "@type": "Place", name: "Rahova" },
]

const SERVICE_CATALOG = [
  {
    name: "Vulcanizare Auto",
    description: "Servicii complete de vulcanizare pentru toate tipurile de anvelope",
    path: "/vulcanizare-auto-bucuresti",
  },
  {
    name: "Schimb Anvelope",
    description: "Schimb rapid de anvelope sezoniere cu montaj și echilibrare",
    path: "/schimb-anvelope-bucuresti",
  },
  {
    name: "Hotel Anvelope",
    description: "Depozitare sigură pentru anvelopele sezoniere",
    path: "/hotel-anvelope-bucuresti",
  },
  {
    name: "Reparații Pană",
    description: "Reparații rapide pentru pană și intervenție promptă",
    path: "/reparatii-pana-bucuresti",
  },
  {
    name: "Îndreptare Jante",
    description: "Diagnostic și îndreptare jante după impact",
    path: "/indreptat-jante-bucuresti",
  },
  {
    name: "Echilibrare Roți",
    description: "Echilibrare roți pentru confort și uzură uniformă",
    path: "/echilibrat-roti-bucuresti",
  },
]

function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  )
}

export function OrganizationSchema() {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "Organization",
        "@id": ORGANIZATION_ID,
        name: SITE_NAME,
        url: SITE_URL,
        email: SITE_EMAIL,
        telephone: SITE_PHONE,
        logo: `${SITE_URL}${SITE_ICON_PATH}`,
        image: SCHEMA_IMAGE,
        address: {
          "@type": "PostalAddress",
          addressLocality: "București",
          addressCountry: "RO",
        },
        areaServed: AREA_SERVED,
        sameAs: [
          "https://www.facebook.com/serviceroti",
          "https://www.instagram.com/serviceroti",
        ],
      }}
    />
  )
}

export function WebSiteSchema() {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: SITE_URL,
        name: SITE_NAME,
        inLanguage: "ro-RO",
        publisher: { "@id": ORGANIZATION_ID },
      }}
    />
  )
}

export function LocalBusinessSchema() {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "AutoRepair",
        "@id": LOCAL_BUSINESS_ID,
        name: SITE_NAME,
        description:
          "Service anvelope profesional în București. Vulcanizare auto, schimb anvelope, hotel anvelope, echilibrare roți, îndreptare jante și reparații pană.",
        url: SITE_URL,
        telephone: SITE_PHONE,
        email: SITE_EMAIL,
        priceRange: "$$",
        image: SCHEMA_IMAGE,
        parentOrganization: { "@id": ORGANIZATION_ID },
        address: siteLocations.map((location) => ({
          "@type": "PostalAddress",
          streetAddress: location.address.split(",")[0],
          addressLocality: "București",
          addressCountry: "RO",
        })),
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
              "Sunday",
            ],
            opens: "07:00",
            closes: "21:30",
          },
        ],
        areaServed: AREA_SERVED,
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Servicii Anvelope",
          itemListElement: SERVICE_CATALOG.map((service) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: service.name,
              description: service.description,
              url: `${SITE_URL}${service.path}`,
              provider: { "@id": LOCAL_BUSINESS_ID },
              areaServed: AREA_SERVED,
            },
          })),
        },
        sameAs: [
          "https://www.facebook.com/serviceroti",
          "https://www.instagram.com/serviceroti",
        ],
      }}
    />
  )
}

export function ServicePageSchema({
  name,
  description,
  path,
}: {
  name: string
  description: string
  path: string
}) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "Service",
        name,
        description,
        url: `${SITE_URL}${path}`,
        serviceType: name,
        provider: { "@id": LOCAL_BUSINESS_ID },
        areaServed: AREA_SERVED,
      }}
    />
  )
}

export function FAQSchema({ faqs }: { faqs: Array<{ question: string; answer: string }> }) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      }}
    />
  )
}

export function HomePageSchemas() {
  return (
    <>
      <OrganizationSchema />
      <WebSiteSchema />
      <LocalBusinessSchema />
    </>
  )
}
