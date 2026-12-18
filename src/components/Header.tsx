"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useLocale } from "@/lib/i18n";
import { useCart } from "@/lib/cart";

const navItems = [
  { href: "/", key: "nav.home", icon: "fa-home" },
  { href: "/menu", key: "nav.menu", icon: "fa-cutlery" },
  { href: "/custom", key: "nav.custom", icon: "fa-birthday-cake" },
  { href: "/classes", key: "nav.classes", icon: "fa-graduation-cap" },
  { href: "/about", key: "nav.about", icon: "fa-info-circle" },
  { href: "/gallery", key: "nav.gallery", icon: "fa-picture-o" },
  { href: "/order", key: "nav.order", icon: "fa-shopping-cart" },
  { href: "/contact", key: "nav.contact", icon: "fa-envelope" },
];

export function Header() {
  const pathname = usePathname();
  const { locale, setLocale, t } = useLocale();
  const { count } = useCart();
  const [open, setOpen] = useState(false);

  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className="site-nav-header">
      <nav className="site-nav" aria-label="Main navigation">
        <div className="site-nav-bar">
          <Link className="site-nav-logo" href="/" onClick={() => setOpen(false)} aria-label="SUPER Chris Pies and Pastries home">
            <span className="logo-text"><span>SUPER</span> Chris<small>Pies and Pastries</small></span>
          </Link>
          <button type="button" className="site-nav-toggle" aria-expanded={open} aria-controls="site-navigation" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
            <span aria-hidden="true" className="site-nav-bars"><span /><span /><span /></span>
            <span>Menu</span>
          </button>
        </div>
        <div id="site-navigation" className={`site-nav-links${open ? " is-open" : ""}`}>
          <ul>
            {navItems.map((item) => (
              <li key={item.href}>
                <Link href={item.href} aria-current={pathname === item.href ? "page" : undefined} onClick={() => setOpen(false)}>
                  <i className={`fa ${item.icon}`} aria-hidden="true" /> {t(item.key)}
                </Link>
              </li>
            ))}
            <li><Link href="/cart" onClick={() => setOpen(false)} aria-label={`Cart, ${count} items`}><i className="fa fa-shopping-basket" aria-hidden="true" /> Cart <span className="site-nav-count">{count}</span></Link></li>
            <li className="site-nav-languages" aria-label="Language switcher">
              <button type="button" className={locale === "en" ? "active" : ""} onClick={() => setLocale("en")} aria-pressed={locale === "en"}>EN</button>
              <button type="button" className={locale === "sw" ? "active" : ""} onClick={() => setLocale("sw")} aria-pressed={locale === "sw"}>SW</button>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
}
