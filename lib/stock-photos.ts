import { imageMeta, imageSrc } from '@/lib/images';

/**
 * Bespoke self-hosted luxury Summerlin West & Red Rock Canyon photographs.
 * Replaced external Pexels stock placeholders so every home-page visual is
 * self-hosted, brand-cohesive, and optimized via Next/Image.
 */
export type StockPhoto = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

const heroEstate = imageMeta('luxury-hero-estate');
const redRockEscarpment = imageMeta('red-rock-panoramic-1');
const redRockTrail = imageMeta('red-rock-panoramic-2');

export const STOCK_PHOTOS = {
  heroRedRock: {
    src: imageSrc('luxury-hero-estate'),
    alt: heroEstate.alt,
    width: heroEstate.width,
    height: heroEstate.height,
  },
  redRockClouds: {
    src: imageSrc('red-rock-panoramic-1'),
    alt: redRockEscarpment.alt,
    width: redRockEscarpment.width,
    height: redRockEscarpment.height,
  },
  redRockTrail: {
    src: imageSrc('red-rock-panoramic-2'),
    alt: redRockTrail.alt,
    width: redRockTrail.width,
    height: redRockTrail.height,
  },
} satisfies Record<string, StockPhoto>;
