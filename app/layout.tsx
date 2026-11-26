import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import AuthProvider from "@/components/AuthProvider";

export const metadata: Metadata = {
  metadataBase: new URL("https://uniquehandicrafts.in"),
  title: {
    default: "Furniture Manufacturer in Jodhpur | Unique Timber & Handicraft",
    template: "%s | Unique Timber & Handicraft",
  },
  description: "Explore wooden furniture and handcrafted pieces from Unique Timber & Handicraft, a Jodhpur-based manufacturer serving buyers across India. Enquire about products and custom requirements.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Furniture Manufacturer in Jodhpur | Unique Timber & Handicraft",
    description: "Explore wooden furniture and handcrafted pieces from Unique Timber & Handicraft, a Jodhpur-based manufacturer serving buyers across India. Enquire about products and custom requirements.",
    url: "https://uniquehandicrafts.in",
    siteName: "Unique Timber & Handicraft",
    images: [
      {
        url: "https://i.postimg.cc/Vs46MpNq/logo.png",
        width: 1200,
        height: 630,
        alt: "Unique Timber & Handicraft - Furniture Manufacturer in Jodhpur",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Furniture Manufacturer in Jodhpur | Unique Timber & Handicraft",
    description: "Explore wooden furniture and handcrafted pieces from Unique Timber & Handicraft, a Jodhpur-based manufacturer serving buyers across India.",
    images: ["https://i.postimg.cc/Vs46MpNq/logo.png"],
  },
};

const serifFont = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-serif",
  display: "swap",
});

const sansFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${serifFont.variable} ${sansFont.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": ["Organization", "LocalBusiness"],
              "@id": "https://uniquehandicrafts.in/#organization",
              name: "Unique Timber & Handicraft",
              url: "https://uniquehandicrafts.in",
              logo: "https://i.postimg.cc/Vs46MpNq/logo.png",
              image: "https://i.postimg.cc/Vs46MpNq/logo.png",
              description: "Jodhpur-based manufacturer of handcrafted wooden furniture, solid wood collections, and custom timber fabrication.",
              email: "uniquetimberhandicraftjodhpur@gmail.com",
              address: {
                "@type": "PostalAddress",
                addressLocality: "Jodhpur",
                addressRegion: "Rajasthan",
                addressCountry: "IN",
              },
              areaServed: [
                {
                  "@type": "AdministrativeArea",
                  name: "Jodhpur",
                },
                {
                  "@type": "Country",
                  name: "India",
                },
              ],
              priceRange: "₹₹₹",
            }),
          }}
        />
        <Script
          id="google-tag-manager"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
              new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
              j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
              'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
              })(window,document,'script','dataLayer','GTM-NHKSZNVD');
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
            `,
          }}
        />
      </head>
      <body>
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-NHKSZNVD"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
