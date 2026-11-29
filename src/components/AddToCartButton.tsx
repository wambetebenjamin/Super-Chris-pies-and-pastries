"use client";

import { useState } from "react";
import { useCart } from "@/lib/cart";
import { useLocale } from "@/lib/i18n";

export function AddToCartButton({ name, compact = false }: { name: string; compact?: boolean }) {
  const { addItem } = useCart();
  const { locale } = useLocale();
  const isSw = locale === "sw";
  const [added, setAdded] = useState(false);
  const handleAdd = () => {
    addItem(name);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1400);
  };

  return (
    <button type="button" className="btn-primary-sc add-to-cart-button" onClick={handleAdd} aria-live="polite">
      <i className={`fa ${added ? "fa-check" : "fa-shopping-basket"}`} aria-hidden="true" />
      <span>{added ? (isSw ? "Imeongezwa" : "Added to cart") : (isSw ? "Ongeza kikapuni" : "Add to cart")}</span>
      {!compact && <i className="fa fa-arrow-right add-to-cart-arrow" aria-hidden="true" />}
    </button>
  );
}
