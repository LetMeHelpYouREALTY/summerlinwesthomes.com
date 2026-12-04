import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import PageSchema from '@/components/seo/page-schema';
import { segmentMetadata } from '@/lib/segment-metadata';

export const metadata: Metadata = segmentMetadata(
  '/summerlin-west-schools-commute-amenities',
);

export default function SummerlinWestSchoolsCommuteAmenitiesLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <>
      <PageSchema path="/summerlin-west-schools-commute-amenities" />
      {children}
    </>
  );
}
