import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import PageSchema from '@/components/seo/page-schema';
import { segmentMetadata } from '@/lib/segment-metadata';

export const metadata: Metadata = segmentMetadata('/listings');

export default function ListingsLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <PageSchema path="/listings" />
      {children}
    </>
  );
}
