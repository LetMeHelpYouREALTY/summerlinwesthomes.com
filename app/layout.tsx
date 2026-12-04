import type { Metadata } from 'next';
import { Figtree, Marcellus } from 'next/font/google';
import Script from 'next/script';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { getSiteUrl } from '@/lib/site-url';
import { BUSINESS } from '@/lib/business';
import GlobalRouteFaq from '@/components/seo/global-route-faq';
import BreadcrumbTrail from '@/components/seo/breadcrumb-trail';
import AeoGbpStrip from '@/components/seo/aeo-gbp-strip';
import SiteHeader from '@/components/site-header';
import SiteFooter from '@/components/site-footer';
import CalendlyAfterListings from '@/components/calendly-after-listings';
import CalendlyClient from '@/components/calendly-client';
import LocalBusinessJsonLd from '@/components/gbp/local-business-jsonld';
import SectionImage from '@/components/media/section-image';
import './globals.css';

declare global {
  interface Window {
    Calendly?: {
      initBadgeWidget: (options: {
        url: string;
        text: string;
        color: string;
        textColor: string;
        branding: boolean;
      }) => void;
      initPopupWidget: (options: { url: string }) => void;
      initInlineWidget: (options: {
        url: string;
        parentElement: HTMLElement;
      }) => void;
      destroyBadgeWidget?: () => void;
    };
  }
}

const siteUrl = getSiteUrl();
const googleSiteVerification =
  process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim();

const marcellus = Marcellus({
  weight: '400',
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-marcellus',
});

const figtree = Figtree({
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-figtree',
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    template: `%s | ${BUSINESS.gbpTitle}`,
    default: `${BUSINESS.gbpTitle} | Luxury Summerlin West Homes for Sale`,
  },
  description: BUSINESS.description,
  keywords: [
    'Summerlin Real Estate',
    'Summerlin West Homes',
    'Dr. Jan Duffy REALTOR',
    'The Ridges Las Vegas luxury homes',
    'Red Rock Country Club real estate',
    'Sun City Summerlin',
    'Del Webb Las Vegas',
    '89135 luxury homes for sale',
    'Las Vegas real estate agent',
  ],
  authors: [{ name: BUSINESS.agentName }],
  creator: BUSINESS.gbpTitle,
  publisher: BUSINESS.brokerage,
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    siteName: BUSINESS.gbpTitle,
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: '/images/luxury-hero-estate.jpg',
        width: 1408,
        height: 768,
        alt: 'Luxury Summerlin West Las Vegas desert estate with Red Rock Canyon views — Summerlin Real Estate | Homes by Dr. Jan Duffy',
        type: 'image/jpeg',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    images: [
      {
        url: '/images/luxury-hero-estate.jpg',
        width: 1408,
        height: 768,
        alt: 'Luxury Summerlin West Las Vegas desert estate with Red Rock Canyon views — Summerlin Real Estate | Homes by Dr. Jan Duffy',
      },
    ],
  },
  other: {
    'geo.region': BUSINESS.geoRegion,
    'geo.placename': BUSINESS.geoPlacename,
    'geo.position': `${BUSINESS.latitude};${BUSINESS.longitude}`,
    ICBM: `${BUSINESS.latitude}, ${BUSINESS.longitude}`,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  ...(googleSiteVerification
    ? { verification: { google: googleSiteVerification } }
    : {}),
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
};

export const viewport = {
  themeColor: '#0b1226',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${marcellus.variable} ${figtree.variable} scroll-smooth`}
    >
      <head>
        {/* RealScout script (load once globally) */}
        <link
          rel="preload"
          href="https://em.realscout.com/widgets/realscout-web-components.umd.js"
          as="script"
        />
        <Script
          id="realscout-widget-js"
          src="https://em.realscout.com/widgets/realscout-web-components.umd.js"
          type="module"
          strategy="afterInteractive"
        />

        {/* RealScout Widget Styles */}
        <style>{`
          realscout-office-listings {
            --rs-listing-divider-color: #c6a769;
            width: 100%;
          }

          realscout-simple-search {
            --rs-ss-font-primary-color: #0b1226;
            --rs-ss-searchbar-border-color: rgba(198, 167, 105, 0.55);
            --rs-ss-box-shadow: 0 10px 25px -8px rgba(11, 18, 38, 0.14);
            --rs-ss-widget-width: 100% !important;
          }
        `}</style>

        <link
          href="https://assets.calendly.com/assets/external/widget.css"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#faf8f4] font-sans text-[#0b1226] antialiased">
        {/* Google Tag */}
        {process.env.NEXT_PUBLIC_GOOGLE_TAG_ID && (
          <>
            <Script
              id="google-tag"
              src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GOOGLE_TAG_ID}`}
              strategy="afterInteractive"
            />
            <Script id="google-tag-config" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${process.env.NEXT_PUBLIC_GOOGLE_TAG_ID}');
              `}
            </Script>
          </>
        )}

        {/* Facebook Pixel */}
        {process.env.NEXT_PUBLIC_FACEBOOK_PIXEL_ID && (
          <Script id="facebook-pixel" strategy="afterInteractive">
            {`
              !function(f,b,e,v,n,t,s)
              {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
              n.callMethod.apply(n,arguments):n.queue.push(arguments)};
              if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
              n.queue=[];t=b.createElement(e);t.async=!0;
              t.src=v;s=b.getElementsByTagName(e)[0];
              s.parentNode.insertBefore(t,s)}(window, document,'script',
              'https://connect.facebook.net/en_US/fbevents.js');
              fbq('init', '${process.env.NEXT_PUBLIC_FACEBOOK_PIXEL_ID}');
              fbq('track', 'PageView');
            `}
          </Script>
        )}

        <script
          src="https://assets.calendly.com/assets/external/widget.js"
          type="text/javascript"
          async
        />
        <CalendlyClient />
        <LocalBusinessJsonLd />
        <SiteHeader />
        <BreadcrumbTrail />
        {children}

        <AeoGbpStrip />

        <section
          aria-label="Featured Summerlin West live MLS listings"
          className="border-t border-[#c6a769]/30 bg-[#f2efe9] px-4 py-14"
        >
          <div className="mx-auto max-w-6xl">
            <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-[#8f6c2e]">
              Las Vegas REALTORS® MLS · Live Feed
            </p>
            <h2 className="mt-2 text-center font-serif text-3xl text-[#0b1226] md:text-4xl">
              Featured Summerlin West Luxury Listings
            </h2>
            <p className="mx-auto mt-3 mb-8 max-w-2xl text-center text-sm text-[#475569] md:text-base">
              Active MLS residences curated by {BUSINESS.gbpTitle}. Call{' '}
              <a
                href={`tel:${BUSINESS.phoneTel}`}
                className="font-semibold text-[#0b1226] underline decoration-[#c6a769] underline-offset-4"
              >
                {BUSINESS.phoneDisplay}
              </a>{' '}
              daily 8:00 AM–8:00 PM for private showings.
            </p>
            <SectionImage
              imageId="hero-listings"
              caption={`Live Summerlin West & Las Vegas luxury MLS inventory · ${BUSINESS.gbpTitle}`}
              className="mb-8"
            />
            <div
              dangerouslySetInnerHTML={{
                __html: `<realscout-office-listings agent-encoded-id="${BUSINESS.realScoutAgentId}" sort-order="NEWEST" listing-status="For Sale" property-types="SFR,MF,TC" price-min="500000" price-max="5000000"></realscout-office-listings>`,
              }}
            />
            <CalendlyAfterListings />
          </div>
        </section>

        <GlobalRouteFaq />
        <SiteFooter />

        {/* Vercel Analytics and Performance Monitoring */}
        <Analytics />
        <SpeedInsights />
        <Script src="/ads-conversions.js" strategy="afterInteractive" />
        <Script
          id="fub-widget-tracker"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `(function(w,i,d,g,e,t){w["WidgetTrackerObject"]=g;(w[g]=w[g]||function() {(w[g].q=w[g].q||[]).push(arguments);}),(w[g].ds=1*new Date());(e="script"), (t=d.createElement(e)),(e=d.getElementsByTagName(e)[0]);t.async=1;t.src=i; e.parentNode.insertBefore(t,e);}) (window,"https://widgetbe.com/agent",document,"widgetTracker"); window.widgetTracker("create", "WT-XQHVYQWW"); window.widgetTracker("send", "pageview");`,
          }}
        />
      </body>
    </html>
  );
}
