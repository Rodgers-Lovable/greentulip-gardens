import companyData from '@/data/company.json'

const venue = companyData.company.seo.jsonLd

const amenities = [
  'Private bathroom',
  'Hot shower',
  'Wi-Fi',
  'TV',
  'Mosquito nets',
  'Tea and coffee',
  'Parking',
  '24-hour security',
]

/** Cottages at the venue. Rates are on request, so no price fields. */
export const lodgingJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'LodgingBusiness',
  name: 'GreenTulip Gardens Cottages',
  url: `${venue.url}/experiences/accommodation`,
  address: venue.address,
  geo: venue.geo,
  telephone: venue.telephone,
  email: venue.email,
  numberOfRooms: 8,
  checkinTime: '12:00',
  checkoutTime: '10:00',
  petsAllowed: true,
  amenityFeature: amenities.map((name) => ({
    '@type': 'LocationFeatureSpecification',
    name,
    value: true,
  })),
  containedInPlace: {
    '@type': venue['@type'],
    '@id': venue['@id'],
    name: venue.name,
    url: venue.url,
  },
}

/** Serialize for an inline JSON-LD script. Escapes "<" so content can't close the tag. */
export const serializeJsonLd = (data: unknown) =>
  JSON.stringify(data).replace(/</g, '\\u003c')
