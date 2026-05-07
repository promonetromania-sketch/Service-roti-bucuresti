export function LocalBusinessSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "AutoRepair",
    "name": "Service Roți București",
    "description": "Service anvelope profesional în București. Vulcanizare auto, schimb anvelope, hotel anvelope, echilibrare roți și reparații pană.",
    "url": "https://serviceroti.ro",
    "telephone": "+40724028290",
    "email": "office@cafycomserv.ro",
    "priceRange": "$$",
    "image": "https://serviceroti.ro/images/hero-vulcanizare.jpg",
    "address": [
      {
        "@type": "PostalAddress",
        "streetAddress": "Strada Antiaeriană 93",
        "addressLocality": "București",
        "addressRegion": "Sector 5",
        "postalCode": "051015",
        "addressCountry": "RO"
      },
      {
        "@type": "PostalAddress",
        "streetAddress": "Str. Doamna Ghica 235",
        "addressLocality": "București",
        "addressRegion": "Sector 2",
        "postalCode": "022865",
        "addressCountry": "RO"
      },
      {
        "@type": "PostalAddress",
        "streetAddress": "Șoseaua Pantelimon 219",
        "addressLocality": "București",
        "addressRegion": "Sector 2",
        "postalCode": "021651",
        "addressCountry": "RO"
      },
      {
        "@type": "PostalAddress",
        "streetAddress": "Șoseaua Dudești-Pantelimon 95",
        "addressLocality": "București",
        "addressRegion": "Sector 2",
        "postalCode": "033091",
        "addressCountry": "RO"
      }
    ],
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "44.4097",
      "longitude": "26.0697"
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        "opens": "07:00",
        "closes": "21:30"
      }
    ],
    "areaServed": {
      "@type": "City",
      "name": "București"
    },
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Servicii Anvelope",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Vulcanizare Auto",
            "description": "Servicii complete de vulcanizare pentru toate tipurile de anvelope"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Schimb Anvelope",
            "description": "Schimb rapid de anvelope sezoniere cu echilibrare"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Hotel Anvelope",
            "description": "Depozitare sigură pentru anvelopele sezoniere"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Reparații Pană",
            "description": "Reparații rapide pentru pană și intervenție promptă"
          }
        }
      ]
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.8",
      "reviewCount": "450"
    },
    "sameAs": [
      "https://www.facebook.com/serviceroti",
      "https://www.instagram.com/serviceroti"
    ]
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}

export function FAQSchema() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Cât durează un schimb de anvelope?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Un schimb complet de anvelope (4 roți) durează în medie 30-45 de minute, incluzând demontarea, montarea și echilibrarea."
        }
      },
      {
        "@type": "Question",
        "name": "Trebuie să fac programare?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Nu este obligatoriu, dar recomandăm să sunați înainte pentru a evita aglomerația, în special în perioadele de schimb sezonier."
        }
      },
      {
        "@type": "Question",
        "name": "Ce include serviciul de hotel anvelope?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Serviciul include depozitarea anvelopelor în condiții optime de temperatură și umiditate, verificarea stării, etichetarea și asigurarea împotriva deteriorării."
        }
      },
      {
        "@type": "Question",
        "name": "Oferiți garanție pentru reparații?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Da, oferim garanție pentru toate reparațiile efectuate. Garanția variază în funcție de tipul intervenției."
        }
      },
      {
        "@type": "Question",
        "name": "Puteți repara orice tip de pană?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Putem repara majoritatea tipurilor de pană, cu excepția celor situate pe flancul anvelopei sau a celor cu deteriorări majore care compromit siguranța."
        }
      }
    ]
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
    />
  )
}
