"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useLocale } from "@/lib/i18n";
import { siteConfig, whatsappUrl } from "@/lib/site";

const specials = [
  {
    title: "Minced Beef Pie",
    titleSw: "Minced Beef Pie",
    desc: "See this item in our menu and message us to check availability and pricing.",
    descSw: "Tazama bidhaa hii kwenye menyu na ututumie ujumbe kuuliza upatikanaji na bei.",
    image: "/images/repo/repo-08.jpg",
  },
  {
    title: "Classic Butter Croissant",
    titleSw: "Classic Butter Croissant",
    desc: "See this item in our menu and message us to check availability and pricing.",
    descSw: "Tazama bidhaa hii kwenye menyu na ututumie ujumbe kuuliza upatikanaji na bei.",
    image: "/images/repo/repo-26.jpg",
  },
  {
    title: "Blueberry Danish",
    titleSw: "Blueberry Danish",
    desc: "See this item in our menu and message us to check availability and pricing.",
    descSw: "Tazama bidhaa hii kwenye menyu na ututumie ujumbe kuuliza upatikanaji na bei.",
    image: "/images/repo/repo-48.jpg",
  },
  {
    title: "Classic Cinnamon Roll",
    titleSw: "Classic Cinnamon Roll",
    desc: "See this item in our menu and message us to check availability and pricing.",
    descSw: "Tazama bidhaa hii kwenye menyu na ututumie ujumbe kuuliza upatikanaji na bei.",
    image: "/images/repo/repo-46.jpg",
  },
];

const heroSlides = [
  "/images/repo/repo-08.jpg",
  "/images/repo/repo-26.jpg",
  "/images/repo/repo-48.jpg",
  "/images/repo/repo-46.jpg",
];

const galleryPreview = [
  { src: "/images/repo/repo-05.jpg", name: "Pumpkin Pie" },
  { src: "/images/repo/repo-08.jpg", name: "Minced Beef Pie" },
  { src: "/images/repo/repo-12.jpg", name: "Peach Danish" },
  { src: "/images/repo/repo-18.jpg", name: "Chocolate Fingers - NEW" },
  { src: "/images/repo/repo-22.jpg", name: "Lemon Cinnamon Roll" },
  { src: "/images/repo/repo-30.jpg", name: "Strawberry Stars" },
];

export default function HomePage() {
  const { locale, t } = useLocale();
  const isSw = locale === "sw";
  const [activeHeroSlide, setActiveHeroSlide] = useState(0);
  const [sharedImageByName, setSharedImageByName] = useState<Record<string, string>>({});
  const displayedHeroSlides = specials.map((item, index) => sharedImageByName[item.title] || heroSlides[index]);

  useEffect(() => {
    let active = true;
    fetch("/api/photo-labels", { cache: "no-store" })
      .then((response) => response.ok ? response.json() : null)
      .then((data: { labels?: Record<string, string> } | null) => {
        if (!active || !data?.labels) return;
        const byName: Record<string, string> = {};
        Object.entries(data.labels).forEach(([filename, label]) => {
          if (label && label !== "__skip__") byName[label] = `/images/repo/${filename}`;
        });
        setSharedImageByName(byName);
      })
      .catch(() => undefined);
    return () => { active = false; };
  }, []);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    const timer = window.setInterval(() => {
      setActiveHeroSlide((current) => (current + 1) % heroSlides.length);
    }, 6000);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <>
      <div
        id="banner"
        className="banner static-banner full-screen-mode parallax"
        aria-label={isSw ? "SUPER Chris Bakery" : "SUPER Chris Pies and Pastries"}
      >
        <div className="home-hero-slides" aria-hidden="true">
          {displayedHeroSlides.map((image, index) => (
            <div
              key={image}
              className={`home-hero-slide${index === activeHeroSlide ? " is-active" : ""}`}
              style={{ backgroundImage: `url(${image})` }}
            />
          ))}
        </div>
        <div className="container pr">
          <div className="col-lg-12 col-md-12 col-sm-12 col-xs-12">
            <div className="banner-static">
              <div className="banner-text">
                <div className="banner-cell">
                  <h1>
                    {isSw ? "Pai safi za " : "Fresh bakes with "}
                    <span className="typer" style={{ color: "#e75b1e" }}>
                      {isSw ? "upendo wa SUPER" : "SUPER heart"}
                    </span>
                  </h1>
                  <h2>{t("home.heroSubtitle")}</h2>
                  <p>{t("home.heroBody")}</p>
                  <div className="hero-actions">
                    <a
                      href={whatsappUrl("Hi SUPER Chris Pies and Pastries, I would like to place an order. Please help me with your menu and availability.")}
                      className="hero-action hero-action-primary"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <i className="fa fa-whatsapp" aria-hidden="true"></i>
                      {t("common.orderNow")}
                      <i className="fa fa-arrow-right hero-action-arrow" aria-hidden="true"></i>
                    </a>
                    <Link href="/classes" className="hero-action hero-action-secondary">
                      <i className="fa fa-graduation-cap" aria-hidden="true"></i>
                      {t("common.bookClass")}
                      <i className="fa fa-arrow-right hero-action-arrow" aria-hidden="true"></i>
                    </Link>
                  </div>
                  <a className="scroll-cue" href="#about" aria-label="Explore the bakery story below">
                    <span className="scroll-cue-icon"><i className="fa fa-angle-down" aria-hidden="true"></i></span>
                    <span>{isSw ? "Gundua zaidi" : "Explore the bakery"}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div id="about" className="about-main pad-top-100 pad-bottom-100">
        <div className="container">
          <div className="row">
            <div className="col-lg-6 col-md-6 col-sm-12 col-xs-12">
              <div className="wow fadeIn" data-wow-duration="1s" data-wow-delay="0.1s">
                <h2 className="block-title">{t("home.storyTitle")}</h2>
                <h3>{t("home.storyHeading")}</h3>
                <p>{t("home.storyP1")}</p>
                <p>{t("home.storyP2")}</p>
                <p>{t("home.storyP3")}</p>
                <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 24 }}>
                  <Link href="/about" className="btn-primary-sc">{t("common.learnMore")}</Link>
                  <a
                    href={whatsappUrl("Hi SUPER Chris Pies and Pastries, I would like to know more about your bakery and place an order.")}
                    className="btn-outline-sc"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {t("common.whatsappUs")}
                  </a>
                </div>
              </div>
            </div>
            <div className="col-lg-6 col-md-6 col-sm-12 col-xs-12">
              <div className="wow fadeIn" data-wow-duration="1s" data-wow-delay="0.1s">
                <div className="about-images">
                  <Image className="about-main" src="/images/repo/repo-06.jpg" alt="Apple Danish" width={500} height={500} style={{ width: "100%", height: "auto" }} />
                  <Image className="about-inset" src="/images/repo/repo-03.jpg" alt="Tart Dough" width={200} height={200} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <section id="special-menu" className="special-menu">
        <div className="container">
          <header className="section-heading">
            <span className="section-eyebrow">{isSw ? "Zilizopendwa" : "Made fresh in Nairobi"}</span>
            <h2 className="block-title">{t("home.specialTitle")}</h2>
            <p className="section-lead">{t("home.specialCaption")}</p>
          </header>
          <div className="specials-grid">
            {specials.map((item) => (
              <article key={item.title} className="signature-card">
                <div className="signature-card-image">
                  <Image
                    src={sharedImageByName[item.title] || item.image}
                    alt={isSw ? item.titleSw : item.title}
                    width={600}
                    height={450}
                  />
                  <span className="signature-card-tag"><i className="fa fa-star" aria-hidden="true"></i> {isSw ? "Chaguo maalum" : "Signature pick"}</span>
                </div>
                <div className="signature-card-content">
                  <h3>{isSw ? item.titleSw : item.title}</h3>
                  <a
                    className="signature-card-link"
                    href={whatsappUrl(`Hi SUPER Chris Pies and Pastries, please confirm availability and price for ${item.title}.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <i className="fa fa-whatsapp" aria-hidden="true"></i>
                    {isSw ? "Uliza kuhusu bidhaa hii" : "Ask about this treat"}
                    <i className="fa fa-arrow-right" aria-hidden="true"></i>
                  </a>
                </div>
              </article>
            ))}
          </div>
          <div className="section-footer-action">
            <Link href="/menu" className="btn-primary-sc">
              {t("common.viewMenu")} <i className="fa fa-arrow-right" aria-hidden="true"></i>
            </Link>
          </div>
        </div>
      </section>

      <div className="about-main pad-top-100 pad-bottom-100">
        <div className="container">
          <div className="row">
            <div className="col-lg-12 col-md-12 col-sm-12 col-xs-12">
              <h2 className="block-title text-center">{t("home.howToOrderTitle")}</h2>
              <p className="title-caption text-center" style={{ color: "#666" }}>{t("home.howToOrderCaption")}</p>
            </div>
          </div>
          <div className="row" style={{ marginTop: 20 }}>
            {[
              { icon: "fa-search", title: t("home.step1Title"), body: t("home.step1Body") },
              { icon: "fa-whatsapp", title: t("home.step2Title"), body: t("home.step2Body") },
              { icon: "fa-heart", title: t("home.step3Title"), body: t("home.step3Body") },
            ].map((step, idx) => (
              <div key={step.title} className="col-lg-4 col-md-4 col-sm-12 col-xs-12" style={{ marginBottom: 24 }}>
                <div className="sc-card" style={{ textAlign: "center" }}>
                  <div className="sc-card-body" style={{ padding: 32 }}>
                    <div style={{ width: 72, height: 72, borderRadius: "50%", background: "#e75b1e", color: "#fff", display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: 30, marginBottom: 18 }}>
                      <i className={`fa ${step.icon}`} aria-hidden="true"></i>
                    </div>
                    <div style={{ fontFamily: "'nautilus_pompiliusregular'", fontSize: 22, color: "#e75b1e", marginBottom: 8 }}>Step {idx + 1}</div>
                    <h3 style={{ fontSize: 28 }}>{step.title}</h3>
                    <p>{step.body}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: 10 }}>
            <a
              href={whatsappUrl("Hi SUPER Chris Pies and Pastries, I would like to place an order. Here is what I need:")}
              className="btn-primary-sc"
              target="_blank"
              rel="noopener noreferrer"
            >
              {t("common.orderOnWhatsApp")}
            </a>
          </div>
        </div>
      </div>

      <section className="team-main parallax" style={{ backgroundImage: "url(/images/repo/repo-35.jpg)" }}>
        <div className="container">
          <div className="classes-cta-card">
            <span className="section-eyebrow">{isSw ? "Jifunze kwa vitendo" : "Learn by doing"}</span>
            <h2 className="block-title">{t("home.classesTeaserTitle")}</h2>
            <p>{t("home.classesTeaserBody")}</p>
            <div className="classes-cta-actions">
              <Link href="/classes" className="btn-primary-sc">
                <i className="fa fa-graduation-cap" aria-hidden="true"></i>
                {t("common.viewClasses")}
                <i className="fa fa-arrow-right" aria-hidden="true"></i>
              </Link>
              <a
                href={whatsappUrl("Hi SUPER Chris Pies and Pastries, I would like to book a baking class. Please share the schedule and availability.")}
                className="btn-outline-sc"
                target="_blank"
                rel="noopener noreferrer"
              >
                <i className="fa fa-whatsapp" aria-hidden="true"></i>
                {t("common.reserveOnWhatsApp")}
              </a>
            </div>
          </div>
        </div>
      </section>

      <div className="gallery-main pad-top-100 pad-bottom-100">
        <div className="container">
          <div className="row">
            <div className="col-lg-12 col-md-12 col-sm-12 col-xs-12">
              <div className="wow fadeIn" data-wow-duration="1s" data-wow-delay="0.1s">
                <h2 className="block-title text-center">{t("home.galleryTitle")}</h2>
                <p className="title-caption text-center" style={{ color: "#666" }}>{t("home.galleryCaption")}</p>
              </div>
              <div className="gallery-grid" style={{ marginTop: 24 }}>
                {galleryPreview.map((img) => (
                  <div key={img.src} className="gallery-item">
                    <Image src={img.src} alt={img.name} width={800} height={600} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  </div>
                ))}
              </div>
              <div style={{ textAlign: "center", marginTop: 28 }}>
                <Link href="/gallery" className="btn-primary-sc">{isSw ? "Tazama Picha Zote" : "View full gallery"}</Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="cta-band">
        <div className="container">
          <div className="row">
            <div className="col-lg-12 col-md-12 col-sm-12 col-xs-12 text-center">
              <h2>{isSw ? "Tayari kuagiza kitu kitamu?" : "Ready for something delicious?"}</h2>
              <p>
                {isSw
                  ? "Tuma oda yako au swali lako kupitia WhatsApp. Tutakujibu haraka na kukuthibitishia maelezo."
                  : "Send your order or question on WhatsApp. We will respond quickly and confirm every detail with you."}
              </p>
              <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
                <a
                  href={whatsappUrl("Hi SUPER Chris Pies and Pastries, I would like to place an order.")}
                  className="btn-primary-sc white-hover"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t("common.orderOnWhatsApp")}
                </a>
                <a href={`mailto:${siteConfig.email}`} className="btn-outline-sc" style={{ borderColor: "#fff", color: "#fff" }}>
                  {t("common.emailUs")}
                </a>
              </div>
              <p style={{ marginTop: 20, fontSize: 14, color: "#ddd" }}>{t("common.artisanNote")} {t("common.allergenNote")}</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
