import { BUSINESS } from '@/lib/business';
import type { SiteImageId } from '@/lib/images';

/**
 * Photorealistic 3D tour stops.
 * Camera flights follow the pattern in Google's Apache-2.0 sample
 * https://github.com/googlemaps-samples/js-3d-storytelling (Google LLC).
 * Coordinates are published pins, not estimates:
 * - Office: Google Business Profile
 * - Downtown Summerlin: Wikipedia, 1980 Festival Plaza Dr
 * - Red Rock Canyon Visitor Center trailhead sign: redrockcanyonlv.org GPS sheet, revised 2020-08-26
 */

export type StoryStop = {
  id: string;
  title: string;
  address: string;
  lat: number;
  lng: number;
  /** Camera height in meters above the stop. */
  heightMeters: number;
  /** Camera heading in degrees. */
  headingDegrees: number;
  imageId: SiteImageId;
  body: string;
};

const OFFICE = {
  lat: BUSINESS.latitude,
  lng: BUSINESS.longitude,
};

const DOWNTOWN_SUMMERLIN = {
  lat: 36.14944,
  lng: -115.33333,
};

const RED_ROCK_VISITOR_CENTER = {
  lat: 36.13514,
  lng: -115.42832,
};

function milesBetween(
  from: { lat: number; lng: number },
  to: { lat: number; lng: number },
): string {
  const toRadians = (degrees: number) => (degrees * Math.PI) / 180;
  const earthMiles = 3958.7613;
  const latitudeDelta = toRadians(to.lat - from.lat);
  const longitudeDelta = toRadians(to.lng - from.lng);
  const startLat = toRadians(from.lat);
  const endLat = toRadians(to.lat);
  const haversine =
    Math.sin(latitudeDelta / 2) ** 2 +
    Math.cos(startLat) * Math.cos(endLat) * Math.sin(longitudeDelta / 2) ** 2;
  const miles = 2 * earthMiles * Math.asin(Math.min(1, Math.sqrt(haversine)));
  return miles.toFixed(1);
}

const downtownMiles = milesBetween(OFFICE, DOWNTOWN_SUMMERLIN);
const redRockMiles = milesBetween(OFFICE, RED_ROCK_VISITOR_CENTER);

export const SUMMERLIN_STORY = {
  title: 'Summerlin West in 3D',
  description: `A three-stop photorealistic tour from the ${BUSINESS.gbpTitle} office at ${BUSINESS.streetAddress}.`,
  stops: [
    {
      id: 'office',
      title: 'West Twain Avenue Office',
      address: `${BUSINESS.streetAddress}, ${BUSINESS.addressLocality}, ${BUSINESS.addressRegion} ${BUSINESS.postalCode}`,
      lat: OFFICE.lat,
      lng: OFFICE.lng,
      heightMeters: 480,
      headingDegrees: 300,
      imageId: 'h3-twain-office',
      body: `${BUSINESS.gbpTitle} is at ${BUSINESS.streetAddress}, ${BUSINESS.addressLocality}, ${BUSINESS.addressRegion} ${BUSINESS.postalCode}. The verified pin is ${BUSINESS.latitude}, ${BUSINESS.longitude}. The office is open ${BUSINESS.hoursLabel}. Call ${BUSINESS.phoneDisplay}.`,
    },
    {
      id: 'downtown-summerlin',
      title: 'Downtown Summerlin',
      address: '1980 Festival Plaza Dr, Las Vegas, NV 89135',
      lat: DOWNTOWN_SUMMERLIN.lat,
      lng: DOWNTOWN_SUMMERLIN.lng,
      heightMeters: 720,
      headingDegrees: 20,
      imageId: 'section-downtown-summerlin',
      body: `Downtown Summerlin is the open-air district at 1980 Festival Plaza Dr, Las Vegas, NV 89135. The published center is ${DOWNTOWN_SUMMERLIN.lat}, ${DOWNTOWN_SUMMERLIN.lng}, ${downtownMiles} miles from the office pin.`,
    },
    {
      id: 'red-rock-canyon',
      title: 'Red Rock Canyon Visitor Center',
      address: '1000 Scenic Loop Drive, Las Vegas, NV 89161',
      lat: RED_ROCK_VISITOR_CENTER.lat,
      lng: RED_ROCK_VISITOR_CENTER.lng,
      heightMeters: 1400,
      headingDegrees: 250,
      imageId: 'red-rock-panoramic-1',
      body: `The Red Rock Canyon Visitor Center is at 1000 Scenic Loop Drive, Las Vegas, NV 89161. The visitor-center trailhead sign is published at ${RED_ROCK_VISITOR_CENTER.lat}, ${RED_ROCK_VISITOR_CENTER.lng}, ${redRockMiles} miles from the office pin.`,
    },
  ] as const satisfies readonly StoryStop[],
} as const;

export type SummerlinStoryStopId = (typeof SUMMERLIN_STORY.stops)[number]['id'];

export function storyStopById(id: string | null | undefined): StoryStop {
  const match = SUMMERLIN_STORY.stops.find((stop) => stop.id === id);
  return match ?? SUMMERLIN_STORY.stops[0];
}
