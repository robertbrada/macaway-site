import { APP_VERSION, PRICE_USD } from './pricing';

/**
 * Lets a search engine read the price and the platform as values rather than out of the prose.
 * Built from pricing.ts for the same reason llms.txt is: one price, one place.
 */
export const softwareApplication = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'MacAway',
  applicationCategory: 'SecurityApplication',
  operatingSystem: 'macOS 13 or later',
  ...(APP_VERSION && { softwareVersion: APP_VERSION }),
  url: 'https://macaway.app/',
  offers: {
    '@type': 'Offer',
    price: PRICE_USD,
    priceCurrency: 'USD',
  },
};
