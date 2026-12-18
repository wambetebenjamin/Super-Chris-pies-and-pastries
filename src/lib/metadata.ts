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
          url: "/images/homepage-share.jpg",
          width: 1200,
          height: 630,
          alt: "SUPER Chris Pies and Pastries homepage, featuring a freshly baked pie",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${siteConfig.name}`,
      description,
      images: ["/images/homepage-share.jpg"],
    },
  };
}
