"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useLocale } from "@/lib/i18n";
import { items } from "@/lib/products";

type GalleryImage = { src: string; name: string };

// Tart artwork and tart-shell imagery are intentionally kept out of the public gallery.
const excludedTartPhotos = new Set(["repo-01.jpg", "repo-02.jpg", "repo-03.jpg", "repo-04.jpg", "repo-50.jpg"]);
const isExcludedTartPhoto = (src: string, name = "") =>
  name.toLowerCase().includes("tart") || excludedTartPhotos.has(src.split("/").pop() || "");

const catalogImages: GalleryImage[] = items.flatMap((item) =>
  item.image && !isExcludedTartPhoto(item.image, item.name)
    ? [{ src: item.image, name: item.name }]
    : [],
);
const newlyUploadedImages = catalogImages.filter((image) => image.src.startsWith("/images/products/"));

export default function GalleryPage() {
  const { locale } = useLocale();
  const isSw = locale === "sw";
  const [galleryImages, setGalleryImages] = useState<GalleryImage[]>(catalogImages);

  useEffect(() => {
    let active = true;
    fetch("/api/photo-labels", { cache: "no-store" })
      .then((response) => response.ok ? response.json() : null)
      .then((data: { labels?: Record<string, string> } | null) => {
        if (!active || !data?.labels || Object.keys(data.labels).length === 0) return;
        const labeledRepositoryImages = Object.entries(data.labels)
          .filter(([filename, label]) => Boolean(label) && label !== "__skip__" && !isExcludedTartPhoto(filename, label))
          .map(([filename, name]) => ({ src: `/images/repo/${filename}`, name }));
        if (labeledRepositoryImages.length === 0) return;
        const unique = new Map<string, GalleryImage>();
        [...labeledRepositoryImages, ...newlyUploadedImages].forEach((image) => unique.set(image.src, image));
        setGalleryImages([...unique.values()]);
      })
      .catch(() => undefined);
    return () => { active = false; };
  }, []);

  return (
    <>
      <div className="page-hero gallery-page-hero" style={{ backgroundImage: "url(/images/repo/repo-18.jpg)" }}>
        <div className="container">
          <h1>{isSw ? "Picha Zetu" : "Gallery"}</h1>
          <p>{isSw ? "Picha za pai na vitafunwa kutoka jikoni kwetu." : "A simple collection of pies and pastries from our kitchen."}</p>
        </div>
      </div>

      <main className="gallery-plain">
        <div className="container">
          <header className="gallery-plain-heading">
            <h2>{isSw ? "Kutoka jikoni" : "From the kitchen"}</h2>
            <Link href="/menu">{isSw ? "Tazama menyu" : "Browse the menu"}<i className="fa fa-arrow-right" aria-hidden="true" /></Link>
          </header>
          <div className="gallery-plain-grid">
            {galleryImages.map((image) => (
              <figure key={`${image.src}-${image.name}`} className="gallery-plain-item">
                <Image src={image.src} alt={image.name} width={900} height={700} sizes="(max-width: 560px) 100vw, (max-width: 900px) 50vw, 25vw" />
                <figcaption>{image.name}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </main>
    </>
  );
}
