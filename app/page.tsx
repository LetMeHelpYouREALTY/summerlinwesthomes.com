import type { Metadata } from 'next';
import PageSchema from '@/components/seo/page-schema';
import { segmentMetadata } from '@/lib/segment-metadata';
import HomePageClient from './home-page-client';

export const metadata: Metadata = segmentMetadata('/');

export default function Page() {
  return (
    <>
      <PageSchema path="/" />
      <HomePageClient />
    </>
  );
}
