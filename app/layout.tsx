import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  preload: true,
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
  preload: true,
});

export const metadata: Metadata = {
  title: "AI Operations Consulting for Moving, HVAC, Roofing | CoreReceptionAI",
  description: "Transform your service business with AI. Start with 24/7 reception ($200/mo), scale to full automation. ROI in 30 Days average ROI. Moving, HVAC, roofing, plumbing specialists.",
  keywords: ["AI operations consulting", "AI receptionist", "service business automation", "HVAC automation", "moving company AI", "roofing automation", "plumbing AI", "workflow automation", "AI consulting"],
  authors: [{ name: "Jason - CoreReceptionAI" }],
  creator: "CoreReceptionAI",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://corereceptionai.com",
    title: "Stop Losing $15K/Month to Missed Calls | CoreReceptionAI",
    description: "AI consulting that transforms service businesses. 24/7 reception, workflow automation, ROI in 30 Days. Book free assessment.",
    siteName: "CoreReceptionAI",
  },
  twitter: {
    card: "summary_large_image",
    title: "Stop Losing $15K/Month to Missed Calls | CoreReceptionAI",
    description: "AI consulting that transforms service businesses. 24/7 reception, workflow automation, ROI in 30 Days. Book free assessment.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const ga4Id = process.env.NEXT_PUBLIC_GA4_ID;

  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`} suppressHydrationWarning>
      <head>
        {/* Calendly Widget */}
        <link href="https://assets.calendly.com/assets/external/widget.css" rel="stylesheet" />
        <script src="https://assets.calendly.com/assets/external/widget.js" type="text/javascript" async></script>

        {/* Google Analytics 4 */}
        {ga4Id && (
          <>
            <script
              async
              src={`https://www.googletagmanager.com/gtag/js?id=${ga4Id}`}
            />
            <script
              dangerouslySetInnerHTML={{
                __html: `
                  window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  gtag('js', new Date());
                  gtag('config', '${ga4Id}', {
                    send_page_view: true,
                    anonymize_ip: true
                  });
                `,
              }}
            />
          </>
        )}

        {/* Schema.org markup for Google */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ConsultingBusiness",
              "name": "CoreReceptionAI",
              "description": "AI operations consulting for service businesses",
              "url": "https://corereceptionai.com",
              "telephone": "+1-555-123-4567",
              "email": "jason@corereceptionai.com",
              "priceRange": "$200-$50000",
              "areaServed": "United States",
              "serviceType": ["AI Consulting", "Workflow Automation", "AI Reception Services"],
              "industry": ["Moving", "HVAC", "Roofing", "Plumbing", "Legal"],
              "founder": {
                "@type": "Person",
                "name": "Jason",
                "jobTitle": "Founder & AI Operations Consultant"
              },
              "offers": [
                {
                  "@type": "Offer",
                  "name": "AI Reception Foundation",
                  "description": "24/7 AI receptionist service",
                  "price": "200",
                  "priceCurrency": "USD",
                  "priceSpecification": {
                    "@type": "UnitPriceSpecification",
                    "price": "200",
                    "priceCurrency": "USD",
                    "unitText": "MONTH"
                  }
                },
                {
                  "@type": "Offer",
                  "name": "Workflow Automation",
                  "description": "Custom workflow automation consulting",
                  "price": "5000-15000",
                  "priceCurrency": "USD"
                },
                {
                  "@type": "Offer",
                  "name": "Full Transformation",
                  "description": "Complete AI operations transformation",
                  "price": "10000-50000",
                  "priceCurrency": "USD"
                }
              ]
            })
          }}
        />
      </head>
      <body suppressHydrationWarning className="pt-[42px]">
        {/* Free Audit Banner - Fixed Top */}
        <div className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-blue-600 to-blue-500 text-white py-2.5 px-4 shadow-lg">
          <div className="max-w-7xl mx-auto flex items-center justify-center gap-3 flex-wrap text-center">
            <span className="inline-flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
              </span>
              <span className="font-semibold text-sm sm:text-base">FREE</span>
            </span>
            <span className="text-sm sm:text-base">AI Readiness Audit - Calculate Your Exact ROI</span>
            <button
              onClick={() => {
                if (typeof window !== 'undefined' && window.Calendly) {
                  window.Calendly.initPopupWidget({url: 'https://calendly.com/jasonriello-corereceptionai/30min'});
                }
                return false;
              }}
              className="inline-flex items-center gap-1 bg-white text-blue-600 px-4 py-1.5 rounded-lg font-semibold text-sm hover:bg-blue-50 transition-all hover:scale-105 shadow-md"
            >
              Get Your Free Audit
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
        <Navigation />
        {children}
        <Footer />
      </body>
    </html>
  );
}
