import type { Metadata } from 'next';
import PageSchema from '@/components/seo/page-schema';
import AboutSection from '@/components/home-spa/about-section';
import { segmentMetadata } from '@/lib/segment-metadata';

export const metadata: Metadata = segmentMetadata('/about');

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#faf8f4]">
      <PageSchema path="/about" />
      <AboutSection />
    </main>
  );
}
