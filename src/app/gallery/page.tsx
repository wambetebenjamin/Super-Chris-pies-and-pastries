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
  const [activeImageIndex, setActiveImageIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activeImageIndex === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveImageIndex(null);
      if (event.key === "ArrowRight") setActiveImageIndex((index) => index === null ? null : (index + 1) % galleryImages.length);
      if (event.key === "ArrowLeft") setActiveImageIndex((index) => index === null ? null : (index - 1 + galleryImages.length) % galleryImages.length);
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [activeImageIndex, galleryImages.length]);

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
      <div className="page-hero gallery-page-hero">
        <Image
          src="/images/repo/repo-18.jpg"
          alt=""
          fill
          priority
          quality={65}
          sizes="100vw"
          className="gallery-hero-photo"
          aria-hidden="true"
        />
        <div className="container">
          <h1>{isSw ? "Picha Zetu" : "Gallery"}</h1>
          <p>{isSw ? "Picha za pai na vitafunwa kutoka jikoni kwetu." : "A simple collection of pies and pastries from our kitchen."}</p>
        </div>
      </div>

      <section className="gallery-plain" aria-label={isSw ? "Picha kutoka jikoni" : "Photos from the kitchen"}>
        <div className="container">
          <header className="gallery-plain-heading">
            <h2>{isSw ? "Kutoka jikoni" : "From the kitchen"}</h2>
            <Link href="/menu">{isSw ? "Tazama menyu" : "Browse the menu"}<i className="fa fa-arrow-right" aria-hidden="true" /></Link>
          </header>
          <div className="gallery-plain-grid">
            {galleryImages.map((image, index) => (
              <figure key={`${image.src}-${image.name}`} className="gallery-plain-item">
                <button
                  type="button"
                  className="gallery-image-trigger"
                  onClick={() => setActiveImageIndex(index)}
                  aria-label={`${isSw ? "Fungua picha" : "View photo"}: ${image.name}`}
                >
                  <Image src={image.src} alt={image.name} width={900} height={700} quality={65} sizes="(max-width: 420px) 100vw, (max-width: 760px) 50vw, 33vw" />
                  <span className="gallery-zoom-hint" aria-hidden="true"><i className="fa fa-search-plus" /></span>
                </button>
                <figcaption>{image.name}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
      {activeImageIndex !== null && galleryImages[activeImageIndex] && (
        <div className="gallery-lightbox" role="presentation" onClick={() => setActiveImageIndex(null)}>
          <div className="gallery-lightbox-panel" role="dialog" aria-modal="true" aria-label={isSw ? "Picha katika mwonekano mkubwa" : "Photo viewer"} onClick={(event) => event.stopPropagation()}>
            <button type="button" className="gallery-lightbox-close" onClick={() => setActiveImageIndex(null)} aria-label={isSw ? "Funga" : "Close photo viewer"}>×</button>
            {galleryImages.length > 1 && <button type="button" className="gallery-lightbox-nav previous" onClick={() => setActiveImageIndex((activeImageIndex - 1 + galleryImages.length) % galleryImages.length)} aria-label={isSw ? "Picha iliyotangulia" : "Previous photo"}>‹</button>}
            <Image src={galleryImages[activeImageIndex].src} alt={galleryImages[activeImageIndex].name} width={1600} height={1200} sizes="92vw" quality={75} priority />
            {galleryImages.length > 1 && <button type="button" className="gallery-lightbox-nav next" onClick={() => setActiveImageIndex((activeImageIndex + 1) % galleryImages.length)} aria-label={isSw ? "Picha inayofuata" : "Next photo"}>›</button>}
            <p className="gallery-lightbox-caption">{galleryImages[activeImageIndex].name}<span>{activeImageIndex + 1} / {galleryImages.length}</span></p>
          </div>
        </div>
      )}
    </>
  );
}
