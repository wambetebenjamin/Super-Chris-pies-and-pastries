"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useLocale } from "@/lib/i18n";
import { siteConfig } from "@/lib/site";
import { categories, items } from "@/lib/products";
import { AddToCartButton } from "@/components/AddToCartButton";
import Link from "next/link";
import { useCart } from "@/lib/cart";

export default function MenuPage() {
  const { locale } = useLocale();
  const { count } = useCart();
  const isSw = locale === "sw";
  const [sharedLabels, setSharedLabels] = useState<Record<string, string>>({});

  useEffect(() => {
    let active = true;
    fetch("/api/photo-labels", { cache: "no-store" })
      .then((response) => response.ok ? response.json() : null)
      .then((data: { labels?: Record<string, string> } | null) => {
        if (!active || !data?.labels) return;
        setSharedLabels(data.labels);
      })
      .catch(() => undefined);
    return () => { active = false; };
  }, []);

  const sharedImageByName = Object.fromEntries(
    Object.entries(sharedLabels)
      .filter(([, label]) => label && label !== "__skip__")
      .map(([filename, label]) => [label, `/images/repo/${filename}`]),
  );

  return (
    <>
      <div className="page-hero" style={{ backgroundImage: "url(/images/repo/repo-12.jpg)" }}>
        <div className="container">
          <h1>{isSw ? "Menyu Yetu" : "Our Menu"}</h1>
          <p>
            {isSw
              ? "Pai safi, vitafunwa, keki, na zaidi. Chagua unachopenda na uongeze kwenye kikapu chako."
              : "Fresh pies, pastries, cakes, and more. Choose your favourites and add them to your cart."}
          </p>
        </div>
      </div>

      <div className="pad-top-100 pad-bottom-100">
        <div className="container">
          <div className="row">
            <div className="col-lg-12 col-md-12 col-sm-12 col-xs-12">
              <h2 className="block-title text-center">{isSw ? "Kila Kitu Kimeokwa kwa Upendo" : "Baked with Love"}</h2>
              <p className="section-lead">
                {isSw
                  ? "Bidhaa zote 50 zimeorodheshwa moja moja. Bei na upatikanaji huthibitishwa kabla ya oda kukamilika."
                  : "All 50 items are listed individually. We confirm availability and pricing before your order is final."}
              </p>
              <div style={{ textAlign: "center", marginBottom: 30, display: "flex", justifyContent: "center", gap: 12, flexWrap: "wrap" }}>
                <Link href="/cart" className="btn-primary-sc"><i className="fa fa-shopping-basket" aria-hidden="true" style={{ marginRight: 8 }} />{isSw ? `Kikapu (${count})` : `View cart (${count})`}</Link>
                <a href={siteConfig.driveMenuUrl} className="btn-outline-sc" target="_blank" rel="noopener noreferrer">
                  <i className="fa fa-file-pdf-o" aria-hidden="true" style={{ marginRight: 8 }}></i>
                  {isSw ? "Tazama menyu kamili kwenye Google Drive" : "View full menu on Google Drive"}
                </a>
              </div>
            </div>
          </div>

          {categories.map((cat) => {
            const catItems = items.filter((i) => i.category === cat.id);
            if (catItems.length === 0) return null;
            return (
              <div key={cat.id} style={{ marginBottom: 50 }}>
                <h3 className="block-title" style={{ fontSize: 40, marginBottom: 24 }}>{isSw ? cat.sw : cat.en}</h3>
                <div className="row">
                  {catItems.map((item) => {
                    const itemImage = item.name.toLowerCase().includes("tart") ? undefined : (sharedImageByName[item.name] || item.image);
                    return (
                    <div key={item.name} className="col-lg-4 col-md-6 col-sm-12 col-xs-12" style={{ marginBottom: 24 }}>
                      <article className={`sc-card menu-product-card${itemImage ? "" : " menu-product-card-text"}`}>
                        {itemImage ? (
                          <Image className="menu-product-photo" src={itemImage} alt={item.name} width={800} height={600} />
                        ) : null}
                        <div className="sc-card-body">
                          <h3>{item.name}</h3>
                          <p>{isSw ? "Tuulize kuhusu upatikanaji na bei." : "Ask us about availability and pricing."}</p>
                          <div className="price-band">{isSw ? "Uliza bei" : "Ask for price"}</div>
                          <AddToCartButton name={item.name} />
                        </div>
                      </article>
                    </div>
                    );
                  })}
                </div>
              </div>
            );
          })}

          <div className="info-strip">
            <h3>{isSw ? "Maelezo Muhimu" : "Good to Know"}</h3>
            <ul>
              <li>{isSw ? "Bakery ya ufundi. Oda zote huthibitishwa kupitia WhatsApp." : "Artisan bakery. All orders confirmed on WhatsApp."}</li>
              <li>{isSw ? "Maelezo ya mzio yanapatikana ukiomba." : "Allergen notes available on request."}</li>
              <li>{isSw ? "Kwa oda kubwa au maalum, tafadhali wasiliana mapema." : "For large or custom orders, please reach out in advance."}</li>
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}
