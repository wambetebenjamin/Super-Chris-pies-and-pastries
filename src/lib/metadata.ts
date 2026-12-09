import type { Metadata } from "next";
import { siteConfig } from "@/lib/site";

export function pageMetadata(title: string, description: string, path: string): Metadata {
  const url = new URL(path, siteConfig.url).toString();
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} | ${siteConfig.name}`,
      description,
      url,
      siteName: siteConfig.name,
      locale: "en_KE",
      type: "website",
      images: [
        {
          url: "/images/products/pizza-selection.jpg",
          width: 1200,
          height: 800,
          alt: "Fresh pies and pastries from SUPER Chris Pies and Pastries in Nairobi",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${siteConfig.name}`,
      description,
      images: ["/images/products/pizza-selection.jpg"],
    },
  };
}
