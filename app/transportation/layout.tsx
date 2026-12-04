import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import PageSchema from '@/components/seo/page-schema';
import { segmentMetadata } from '@/lib/segment-metadata';

export const metadata: Metadata = segmentMetadata('/transportation');

export default function TransportationLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <>
      <PageSchema path="/transportation" />
      {children}
    </>
  );
}
