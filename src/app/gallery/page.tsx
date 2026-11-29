"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useLocale } from "@/lib/i18n";
import { categories, items } from "@/lib/products";

type GalleryImage = { src: string; name: string; category: string };

// Exclude the tart menu artwork and tart-shell photo from the public gallery.
const excludedTartPhotos = new Set(["repo-01.jpg", "repo-02.jpg", "repo-03.jpg", "repo-04.jpg", "repo-50.jpg"]);
const isExcludedTartPhoto = (src: string, name = "") =>
  name.toLowerCase().includes("tart") || excludedTartPhotos.has(src.split("/").pop() || "");

const catalogImages: GalleryImage[] = items.flatMap((item) =>
  item.image && !isExcludedTartPhoto(item.image, item.name)
    ? [{ src: item.image, name: item.name, category: item.category }]
    : [],
);
const newlyUploadedImages = catalogImages.filter((image) => image.src.startsWith("/images/products/"));

export default function GalleryPage() {
  const { locale } = useLocale();
  const isSw = locale === "sw";
  const [galleryImages, setGalleryImages] = useState<GalleryImage[]>(catalogImages);
  const [activeCategory, setActiveCategory] = useState("all");
  const [search, setSearch] = useState("");

  useEffect(() => {
    let active = true;
    fetch("/api/photo-labels", { cache: "no-store" })
      .then((response) => response.ok ? response.json() : null)
      .then((data: { labels?: Record<string, string> } | null) => {
        if (!active || !data?.labels || Object.keys(data.labels).length === 0) return;
        const knownCategoryByName = new Map(items.map((item) => [item.name, item.category]));
        const labeledRepositoryImages = Object.entries(data.labels)
          .filter(([filename, label]) => Boolean(label) && label !== "__skip__" && !isExcludedTartPhoto(filename, label))
          .map(([filename, name]) => ({
            src: `/images/repo/${filename}`,
            name,
            category: knownCategoryByName.get(name) || "other",
          }));
        if (labeledRepositoryImages.length === 0) return;
        const unique = new Map<string, GalleryImage>();
        [...labeledRepositoryImages, ...newlyUploadedImages].forEach((image) => unique.set(image.src, image));
        setGalleryImages([...unique.values()]);
      })
      .catch(() => undefined);
    return () => { active = false; };
  }, []);

  const visibleImages = useMemo(() => {
    const normalizedSearch = search.trim().toLocaleLowerCase();
    return galleryImages.filter((image) => {
      const matchesCategory = activeCategory === "all" || image.category === activeCategory;
      const matchesSearch = !normalizedSearch || image.name.toLocaleLowerCase().includes(normalizedSearch);
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, galleryImages, search]);

  const filterCategories = categories.filter((category) => galleryImages.some((image) => image.category === category.id));

  return (
    <>
      <div className="page-hero gallery-page-hero" style={{ backgroundImage: "url(/images/repo/repo-18.jpg)" }}>
        <div className="container">
          <span className="gallery-hero-eyebrow">{isSw ? "SUPER Chris · Nairobi" : "SUPER Chris · Nairobi"}</span>
          <h1>{isSw ? "Picha Zetu" : "The Gallery"}</h1>
          <p>
            {isSw
              ? "Tazama pai, vitafunwa na bidhaa tunazooka kwa upendo."
              : "A closer look at the pies, pastries and bakes coming out of our kitchen."}
          </p>
        </div>
      </div>

      <main className="gallery-page-shell">
        <div className="container">
          <header className="gallery-page-heading">
            <div>
              <span className="section-eyebrow">{isSw ? "Kutoka jikoni" : "Fresh from the kitchen"}</span>
              <h2>{isSw ? "Gundua bidhaa zetu" : "A little something for every craving"}</h2>
              <p>{isSw ? "Chuja kwa aina au tafuta jina la bidhaa." : "Filter by bake or search for a favourite."}</p>
            </div>
            <Link href="/menu" className="gallery-menu-link">
              {isSw ? "Fungua menyu" : "Browse the menu"}
              <i className="fa fa-arrow-right" aria-hidden="true" />
            </Link>
          </header>

          <section className="gallery-controls" aria-label={isSw ? "Vichujio vya picha" : "Gallery filters"}>
            <div className="gallery-filter-row" role="group" aria-label={isSw ? "Chuja kwa aina" : "Filter by category"}>
              <button type="button" className={`gallery-filter${activeCategory === "all" ? " is-active" : ""}`} aria-pressed={activeCategory === "all"} onClick={() => setActiveCategory("all")}>
                {isSw ? "Zote" : "All bakes"}
              </button>
              {filterCategories.map((category) => (
                <button key={category.id} type="button" className={`gallery-filter${activeCategory === category.id ? " is-active" : ""}`} aria-pressed={activeCategory === category.id} onClick={() => setActiveCategory(category.id)}>
                  {isSw ? category.sw : category.en}
                </button>
              ))}
            </div>
            <label className="gallery-search">
              <i className="fa fa-search" aria-hidden="true" />
              <span className="sr-only">{isSw ? "Tafuta bidhaa" : "Search bakes"}</span>
              <input type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder={isSw ? "Tafuta bidhaa..." : "Search the gallery..."} />
              {search && <button type="button" onClick={() => setSearch("")} aria-label={isSw ? "Futa utafutaji" : "Clear search"}><i className="fa fa-times" aria-hidden="true" /></button>}
            </label>
          </section>

          <div className="gallery-result-line" aria-live="polite">
            <span>{isSw ? `${visibleImages.length} picha` : `${visibleImages.length} ${visibleImages.length === 1 ? "bake" : "bakes"}`}</span>
          </div>

          {visibleImages.length ? (
            <div className="gallery-photo-grid">
              {visibleImages.map((image) => {
                const category = categories.find((item) => item.id === image.category);
                return (
                  <figure key={`${image.src}-${image.name}`} className="gallery-photo-card">
                    <div className="gallery-photo-frame">
                      <Image src={image.src} alt={image.name} width={900} height={700} sizes="(max-width: 560px) 100vw, (max-width: 900px) 50vw, 25vw" />
                      <span className="gallery-photo-category">{category ? (isSw ? category.sw : category.en) : (isSw ? "Maalum" : "More to love")}</span>
                      <figcaption>{image.name}</figcaption>
                    </div>
                  </figure>
                );
              })}
            </div>
          ) : (
            <div className="gallery-empty-state">
              <i className="fa fa-search" aria-hidden="true" />
              <h3>{isSw ? "Hakuna picha zilizopatikana" : "No bakes found"}</h3>
              <p>{isSw ? "Jaribu jina tofauti au futa vichujio." : "Try another search or clear the filters to see everything."}</p>
              <button type="button" className="btn-outline-sc" onClick={() => { setSearch(""); setActiveCategory("all"); }}>{isSw ? "Futa vichujio" : "Clear filters"}</button>
            </div>
          )}
        </div>
      </main>
    </>
  );
}
