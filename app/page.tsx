import type { Metadata } from 'next';
import PageSchema from '@/components/seo/page-schema';
import { segmentMetadata } from '@/lib/segment-metadata';
import HomePageClient from './home-page-client';

const HOME_TITLE = 'Summerlin West Homes for Sale | Summerlin Real Estate';
const baseMeta = segmentMetadata('/');

export const metadata: Metadata = {
  ...baseMeta,
  title: { absolute: HOME_TITLE },
  openGraph: { ...baseMeta.openGraph, title: HOME_TITLE },
  twitter: { ...baseMeta.twitter, title: HOME_TITLE },
};

export default function Page() {
  return (
    <>
      <PageSchema path="/" />
      <HomePageClient />
    </>
  );
}
