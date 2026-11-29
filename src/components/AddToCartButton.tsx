"use client";

import { useState } from "react";
import { useCart } from "@/lib/cart";
import { useLocale } from "@/lib/i18n";

export function AddToCartButton({ name }: { name: string }) {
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
    <button
      type="button"
      className={`add-to-cart-icon${added ? " is-added" : ""}`}
      onClick={handleAdd}
      aria-label={isSw ? `Ongeza ${name} kikapuni` : `Add ${name} to cart`}
    >
      <i className={`fa ${added ? "fa-check" : "fa-shopping-basket"}`} aria-hidden="true" />
      <span className="sr-only" role="status" aria-live="polite">
        {added ? (isSw ? `${name} imeongezwa kikapuni` : `${name} added to cart`) : ""}
      </span>
    </button>
  );
}
