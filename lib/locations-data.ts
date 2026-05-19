/** Cale relativă la public/service-roti-bucuresti (ex: fișier.jpg sau images/fișier.png). Segmentele sunt URL-encoded separat. */
export function serviceRotiAsset(relativePath: string) {
  const segments = relativePath.split('/').filter(Boolean).map((s) => encodeURIComponent(s))
  return `/service-roti-bucuresti/${segments.join('/')}`
}

export const HOME_HERO_IMAGE = serviceRotiAsset('VULCANIZARE bucuresti.jpg')

type OpeningHoursSpecification = {
  '@type': 'OpeningHoursSpecification'
  dayOfWeek: string[]
  opens: string
  closes: string
}

export type SiteLocation = {
  name: string
  address: string
  phone: string
  hours: string
  nearby: string
  mapUrl: string
  mapEmbed: string
  latitude: number
  longitude: number
  openingHoursSpecification: OpeningHoursSpecification[]
  /** Cale relativă: rădăcină sau images/... în public/service-roti-bucuresti */
  photoFile: string
  photoAlt: string
}

const WEEKDAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']
const WEEKEND = ['Saturday', 'Sunday']
const ALL_DAYS = [...WEEKDAYS, ...WEEKEND]

export const siteLocations: SiteLocation[] = [
  {
    name: 'Rahova - Sector 5',
    address: 'Strada Triunghiului nr. 44A, Sector 5, București',
    phone: '0721 248 023 / 0729 088 920',
    hours: 'Luni - Duminică: 07:00 - 21:30',
    nearby:
      'Aproape de Rahova, Sebastian, 13 Septembrie, Ferentari și Liberty Center',
    mapUrl: 'https://maps.google.com/?q=Strada+Triunghiului+44A+Sector+5+Bucuresti',
    mapEmbed:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2849.5!2d26.0697!3d44.4097!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDTCsDI0JzM0LjkiTiAyNsKwMDQnMTAuOSJF!5e0!3m2!1sro!2sro!4v1',
    latitude: 44.4097,
    longitude: 26.0697,
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ALL_DAYS,
        opens: '07:00',
        closes: '21:30',
      },
    ],
    photoFile: 'images/vulcanizare antiaeriana.png',
    photoAlt: 'Vulcanizare Rahova Sector 5 București',
  },
  {
    name: 'Doamna Ghica - Sector 2',
    address: 'Doamna Ghica nr. 235, Sector 2, București',
    phone: '0729 088 920',
    hours: 'Luni - Vineri: 07:00 - 21:30 | Sâmbătă - Duminică: 08:00 - 20:00',
    nearby:
      'În apropiere de Colentina, Tei, Obor, Fundeni și Ștefan cel Mare',
    mapUrl: 'https://maps.google.com/?q=Strada+Doamna+Ghica+235+Bucuresti',
    mapEmbed:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2847.5!2d26.1297!3d44.4597!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDTCsDI3JzM0LjkiTiAyNsKwMDcnNDYuOSJF!5e0!3m2!1sro!2sro!4v1',
    latitude: 44.4597,
    longitude: 26.1297,
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: WEEKDAYS,
        opens: '07:00',
        closes: '21:30',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: WEEKEND,
        opens: '08:00',
        closes: '20:00',
      },
    ],
    photoFile: 'Doamna Ghica - Colentina.jpeg',
    photoAlt: 'Vulcanizare Doamna Ghica Colentina București',
  },
  {
    name: 'Dudești-Pantelimon - Sector 3',
    address: 'Șoseaua Dudești Pantelimon nr. 95, Sector 3, București',
    phone: '0721 248 023',
    hours: 'Luni - Duminică: 07:00 - 21:30',
    nearby:
      'În apropiere de Dudești, Titan, Baba Novac, Dristor și Piața Muncii',
    mapUrl: 'https://maps.google.com/?q=Soseaua+Dudesti+Pantelimon+95+Sector+3+Bucuresti',
    mapEmbed:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2848.8!2d26.1497!3d44.4297!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDTCsDI1JzQ2LjkiTiAyNsKwMDgnNTguOSJF!5e0!3m2!1sro!2sro!4v1',
    latitude: 44.4297,
    longitude: 26.1497,
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ALL_DAYS,
        opens: '07:00',
        closes: '21:30',
      },
    ],
    photoFile: 'vulcanizare dudesti pantelimon sector 2.jpeg',
    photoAlt: 'Vulcanizare Dudești Pantelimon Sector 3',
  },
  {
    name: 'Pantelimon - Sector 2',
    address: 'Șoseaua Pantelimon nr. 219, Sector 2, București',
    phone: '0771 250 364',
    hours: 'Luni - Vineri: 08:00 - 20:00 | Sâmbătă - Duminică: 08:00 - 18:00',
    nearby:
      'Aproape de Pantelimon, Iancului, Morarilor, zona Mega Mall și Delfinului',
    mapUrl: 'https://maps.google.com/?q=Soseaua+Pantelimon+219+Bucuresti',
    mapEmbed:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2848.5!2d26.1597!3d44.4397!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDTCsDI2JzIyLjkiTiAyNsKwMDknMzQuOSJF!5e0!3m2!1sro!2sro!4v1',
    latitude: 44.4397,
    longitude: 26.1597,
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: WEEKDAYS,
        opens: '08:00',
        closes: '20:00',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: WEEKEND,
        opens: '08:00',
        closes: '18:00',
      },
    ],
    photoFile: 'vulcanizare pantelimon.jpeg',
    photoAlt: 'Vulcanizare Pantelimon Sector 2',
  },
]

export function locationSlug(name: string) {
  return name
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

export function locationTelephone(phone: string) {
  const primary = phone.split(' / ')[0]?.trim() ?? phone
  const digits = primary.replace(/\D/g, '')
  return digits.startsWith('40') ? `+${digits}` : `+40${digits}`
}

export function locationWazeUrl(location: SiteLocation) {
  return `https://waze.com/ul?ll=${location.latitude},${location.longitude}&navigate=yes`
}
