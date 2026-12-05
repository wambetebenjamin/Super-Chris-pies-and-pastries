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

export const metadata: Metadata = {
  title: {
    default: "SUPER Chris Pies and Pastries | Fresh Pies, Pastries and Baking Classes in Kenya",
    template: "%s | SUPER Chris Pies and Pastries",
  },
  description: siteConfig.oneLiner,
  applicationName: "SUPER Chris Pies and Pastries",
  metadataBase: new URL("https://super-chris-pies-and-pastries.vercel.app"),
  openGraph: {
    title: "SUPER Chris Pies and Pastries",
    description: siteConfig.oneLiner,
    type: "website",
    locale: "en_KE",
    siteName: "SUPER Chris Pies and Pastries",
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
