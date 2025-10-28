import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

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
  title: "CoreReceptionAI - AI Automation for Service Businesses",
  description: "Stop losing $15K-$35K/year to missed calls. Custom AI systems built in weeks, not months.",
  keywords: ["AI automation", "service business automation", "AI receptionist", "business websites", "workflow automation", "HVAC automation", "contractor automation"],
  authors: [{ name: "CoreReceptionAI" }],
  creator: "CoreReceptionAI",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://corereceptionai.com",
    title: "CoreReceptionAI - AI Automation for Service Businesses",
    description: "Stop losing $15K-$35K/year to missed calls. Custom AI systems built in weeks.",
    siteName: "CoreReceptionAI",
  },
  twitter: {
    card: "summary_large_image",
    title: "CoreReceptionAI - AI Automation for Service Businesses",
    description: "Stop losing $15K-$35K/year to missed calls. Custom AI systems built in weeks.",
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
              "@type": "Organization",
              "name": "CoreReceptionAI",
              "description": "AI Operations Consulting for Service Businesses",
              "url": "https://corereceptionai.com",
              "email": "jason@corereceptionai.com",
              "founder": {
                "@type": "Person",
                "name": "Jason"
              },
              "offers": [
                {
                  "@type": "Offer",
                  "name": "Website + AI Assistant",
                  "price": "1000-3000",
                  "priceCurrency": "USD"
                },
                {
                  "@type": "Offer",
                  "name": "24/7 AI Receptionist",
                  "price": "200",
                  "priceCurrency": "USD",
                  "priceSpecification": {
                    "@type": "UnitPriceSpecification",
                    "price": "200",
                    "priceCurrency": "USD",
                    "unitText": "MONTH"
                  }
                }
              ]
            })
          }}
        />
      </head>
      <body suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
