import type { Metadata, Viewport } from "next";
import "./globals.css";
import { LocaleProvider } from "@/lib/i18n";
import { CartProvider } from "@/lib/cart";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { LenisProvider } from "@/components/LenisProvider";
import { siteConfig } from "@/lib/site";
import { Providers } from "@/components/Providers";

const bakeryStructuredData = {
  "@context": "https://schema.org",
  "@type": "Bakery",
  name: siteConfig.name,
  url: siteConfig.url,
  logo: `${siteConfig.url}/logo.svg`,
  image: `${siteConfig.url}/images/products/pizza-selection.jpg`,
  description: siteConfig.oneLiner,
  email: siteConfig.email,
  telephone: `+${siteConfig.whatsappNumber}`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Nairobi",
    addressCountry: "KE",
  },
  areaServed: [
    { "@type": "City", name: "Nairobi" },
    { "@type": "Country", name: "Kenya" },
  ],
  hasMenu: `${siteConfig.url}/menu`,
};

export const metadata: Metadata = {
  title: {
    default: "SUPER Chris Pies and Pastries | Nairobi Bakery",
    template: "%s | SUPER Chris Pies and Pastries",
  },
  description: siteConfig.oneLiner,
  applicationName: siteConfig.name,
  metadataBase: new URL(siteConfig.url),
  alternates: { canonical: "/" },
  keywords: [
    "bakery in Nairobi",
    "pies in Nairobi",
    "pastries in Nairobi",
    "custom cakes Nairobi",
    "baking classes Nairobi",
    "SUPER Chris Pies and Pastries",
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  openGraph: {
    title: "SUPER Chris Pies and Pastries | Nairobi Bakery",
    description: siteConfig.oneLiner,
    url: siteConfig.url,
    type: "website",
    locale: "en_KE",
    siteName: siteConfig.name,
    images: [
      {
        url: "/images/products/pizza-selection.jpg",
        width: 1200,
        height: 800,
        alt: "Pies and pastries from SUPER Chris Pies and Pastries in Nairobi",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SUPER Chris Pies and Pastries | Nairobi Bakery",
    description: siteConfig.oneLiner,
    images: ["/images/products/pizza-selection.jpg"],
  },

  icons: {
    icon: [
      { url: "/icons/app-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/app-512.png", sizes: "512x512", type: "image/png" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: "/icons/apple-touch-icon.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: "#e75b1e",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(bakeryStructuredData).replace(/</g, "\\u003c") }}
        />
      </head>
      <body>
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <Providers>
          <LocaleProvider>
            <CartProvider>
              <LenisProvider>
                <Header />
                <main id="main-content">{children}</main>
                <Footer />
                <FloatingWhatsApp />
              </LenisProvider>
            </CartProvider>
          </LocaleProvider>
        </Providers>
      </body>
    </html>
  );
}
