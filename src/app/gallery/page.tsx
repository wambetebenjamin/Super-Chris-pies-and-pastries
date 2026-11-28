"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useLocale } from "@/lib/i18n";
import { siteConfig } from "@/lib/site";
import { items } from "@/lib/products";

type GalleryImage = { src: string; name: string };

const catalogImages: GalleryImage[] = items.flatMap((item) =>
  item.image ? [{ src: item.image, name: item.name }] : [],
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
        if (!active || !data?.labels) return;
        const labeledRepositoryImages = Object.entries(data.labels)
          .filter(([, label]) => Boolean(label) && label !== "__skip__")
          .map(([filename, name]) => ({ src: `/images/repo/${filename}`, name }));
        setGalleryImages([...labeledRepositoryImages, ...newlyUploadedImages]);
      })
      .catch(() => undefined);
    return () => { active = false; };
  }, []);

  return (
    <>
      <div className="page-hero" style={{ backgroundImage: "url(/images/repo/repo-18.jpg)" }}>
        <div className="container">
          <h1>{isSw ? "Picha Zetu" : "Gallery"}</h1>
          <p>
            {isSw
              ? "Picha zenye majina halisi ya bidhaa kutoka SUPER Chris Pies and Pastries."
              : "Photos of labeled bakes and menu items from SUPER Chris Pies and Pastries."}
          </p>
        </div>
      </div>

      <div className="pad-top-100 pad-bottom-100">
        <div className="container">
          <div className="row">
            <div className="col-lg-12 col-md-12 col-sm-12 col-xs-12">
              <h2 className="block-title text-center">{isSw ? "Safi Kutoka Jikoni" : "Fresh from the Kitchen"}</h2>
              <p className="section-lead">
                {isSw
                  ? "Kila picha ina jina lake halisi la bidhaa."
                  : "Each photo is shown with its exact product label."}
              </p>
              <div style={{ textAlign: "center", marginBottom: 30 }}>
                <a href={siteConfig.driveGalleryUrl} className="btn-outline-sc" target="_blank" rel="noopener noreferrer">
                  <i className="fa fa-google" aria-hidden="true" style={{ marginRight: 8 }}></i>
                  {isSw ? "Tazama picha zaidi kwenye Google Drive" : "View photo gallery on Google Drive"}
                </a>
              </div>
              <div className="gallery-grid">
                {galleryImages.map((img) => (
                  <div key={`${img.src}-${img.name}`} className="gallery-item">
                    <Image src={img.src} alt={img.name} width={900} height={700} style={{ width: "100%", height: "100%", minHeight: 260, objectFit: "cover" }} />
                    <div className="gallery-caption">{img.name}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
