import { HOME_HERO_IMAGE, locationSlug, locationTelephone, siteLocations } from "@/lib/locations-data"
import { SITE_EMAIL, SITE_ICON_PATH, SITE_NAME, SITE_PHONE, SITE_URL } from "@/lib/site-seo"

const SCHEMA_IMAGE = `${SITE_URL}${HOME_HERO_IMAGE}`
const ORGANIZATION_ID = `${SITE_URL}/#organization`
const WEBSITE_ID = `${SITE_URL}/#website`

const AREA_SERVED = [
  { "@type": "City", name: "București" },
  { "@type": "AdministrativeArea", name: "Sector 2 București" },
  { "@type": "AdministrativeArea", name: "Sector 3 București" },
  { "@type": "AdministrativeArea", name: "Sector 5 București" },
  { "@type": "AdministrativeArea", name: "Sector 6 București" },
  { "@type": "Place", name: "Pantelimon" },
  { "@type": "Place", name: "Doamna Ghica" },
  { "@type": "Place", name: "Colentina" },
  { "@type": "Place", name: "Dudești-Pantelimon" },
  { "@type": "Place", name: "Republica" },
  { "@type": "Place", name: "Rahova" },
  { "@type": "Place", name: "Militari" },
  { "@type": "Place", name: "Chiajna" },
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

function buildSameAs() {
  return [
    process.env.NEXT_PUBLIC_FACEBOOK_URL,
    process.env.NEXT_PUBLIC_INSTAGRAM_URL,
    process.env.NEXT_PUBLIC_GOOGLE_BUSINESS_URL,
  ].filter((url): url is string => Boolean(url?.trim()))
}

function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  )
}

export function OrganizationSchema() {
  const sameAs = buildSameAs()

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
        contactPoint: [
          {
            "@type": "ContactPoint",
            telephone: SITE_PHONE,
            contactType: "customer service",
            areaServed: "RO",
            availableLanguage: ["ro"],
          },
        ],
        ...(sameAs.length > 0 ? { sameAs } : {}),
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

export function LocationBusinessSchemas() {
  return (
    <>
      {siteLocations.map((location) => {
        const locationId = `${SITE_URL}/#location-${locationSlug(location.name)}`
        const streetAddress = location.address.split(",")[0]?.trim() ?? location.address
        const telephone = locationTelephone(location.phone)

        return (
          <JsonLd
            key={locationId}
            data={{
              "@context": "https://schema.org",
              "@type": "AutoRepair",
              "@id": locationId,
              name: `${SITE_NAME} - ${location.name}`,
              description:
                "Service anvelope profesional în București. Vulcanizare auto, schimb anvelope, hotel anvelope, echilibrare roți, îndreptare jante și reparații pană.",
              url: `${SITE_URL}/contact#locatii`,
              telephone,
              email: SITE_EMAIL,
              priceRange: "$$",
              image: SCHEMA_IMAGE,
              parentOrganization: { "@id": ORGANIZATION_ID },
              address: {
                "@type": "PostalAddress",
                streetAddress,
                addressLocality: "București",
                addressCountry: "RO",
              },
              geo: {
                "@type": "GeoCoordinates",
                latitude: location.latitude,
                longitude: location.longitude,
              },
              openingHoursSpecification: location.openingHoursSpecification,
              areaServed: AREA_SERVED,
              contactPoint: [
                {
                  "@type": "ContactPoint",
                  telephone,
                  contactType: "customer service",
                  areaServed: "București",
                  availableLanguage: ["ro"],
                },
              ],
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
                    provider: { "@id": locationId },
                    areaServed: AREA_SERVED,
                  },
                })),
              },
            }}
          />
        )
      })}
    </>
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
        provider: { "@id": ORGANIZATION_ID },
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
      <LocationBusinessSchemas />
    </>
  )
}
