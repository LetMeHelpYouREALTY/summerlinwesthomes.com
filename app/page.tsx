import type { Metadata } from 'next';
import PageSchema from '@/components/seo/page-schema';
import { segmentMetadata } from '@/lib/segment-metadata';
import HomePageClient from './home-page-client';

const baseMeta = segmentMetadata('/');

export const metadata: Metadata = {
  ...baseMeta,
  title: {
    absolute:
      'Summerlin Real Estate | Luxury Homes for Sale in Summerlin West, Las Vegas',
  },
};

export default function Page() {
  return (
    <>
      <PageSchema path="/" />
      <HomePageClient />
    </>
  );
}
