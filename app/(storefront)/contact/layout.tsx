import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us | Furniture Manufacturer in Jodhpur",
  description:
    "Get in touch with Unique Timber & Handicraft, a Jodhpur-based furniture manufacturer. Enquire about solid wood pieces, wholesale orders, and custom manufacturing across India.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact Us | Furniture Manufacturer in Jodhpur",
    description:
      "Get in touch with Unique Timber & Handicraft, a Jodhpur-based furniture manufacturer. Enquire about solid wood pieces, wholesale orders, and custom manufacturing across India.",
    url: "https://uniquehandicrafts.in/contact",
    siteName: "Unique Timber & Handicraft",
    images: [
      {
        url: "https://i.postimg.cc/Vs46MpNq/logo.png",
        width: 1200,
        height: 630,
        alt: "Contact Unique Timber & Handicraft Jodhpur",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
