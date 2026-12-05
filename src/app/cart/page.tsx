"use client";

import Link from "next/link";
import { useCart } from "@/lib/cart";
import { whatsappUrl } from "@/lib/site";

export default function CartPage() {
  const { items, count, removeItem, setQuantity, clearCart } = useCart();
  const orderMessage = `Hi SUPER Chris Pies and Pastries, I would like to order:\n${items.map((line) => `${line.quantity} × ${line.name}`).join("\n")}\nPlease confirm whether each item is available freshly baked or frozen, along with pricing and collection or delivery details.`;

  return (
    <>
      <div className="page-hero cart-page-hero">
        <div className="container">
          <h1>Your Cart</h1>
          <p>Review your selection. We’ll confirm availability and pricing before your order is final.</p>
        </div>
      </div>
      <section className="cart-section pad-top-70 pad-bottom-100">
        <div className="container">
          <div className="cart-panel">
            <div className="cart-heading">
              <div><span className="section-eyebrow">Ready when you are</span><h2>Your selection</h2></div>
              <span className="cart-count">{count} {count === 1 ? "item" : "items"}</span>
            </div>
            {items.length === 0 ? (
              <div className="cart-empty"><i className="fa fa-shopping-basket" aria-hidden="true" /><h3>Your cart is waiting for something lovely.</h3><p>Browse the menu and add your favourites to get started.</p><Link href="/menu" className="btn-primary-sc">Explore the menu <i className="fa fa-arrow-right" aria-hidden="true" /></Link></div>
            ) : (
              <>
                <ul className="cart-lines">
                  {items.map((line) => (
                    <li key={line.name} className="cart-line">
                      <div className="cart-line-details"><h3>{line.name}</h3><span>Price confirmed when we contact you</span></div>
                      <div className="cart-line-actions">
                        <label className="sr-only" htmlFor={`quantity-${line.name}`}>Quantity for {line.name}</label>
                        <input id={`quantity-${line.name}`} type="number" min="1" value={line.quantity} onChange={(event) => setQuantity(line.name, Number(event.target.value))} />
                        <button type="button" className="cart-remove" onClick={() => removeItem(line.name)} aria-label={`Remove ${line.name} from cart`}>Remove</button>
                      </div>
                    </li>
                  ))}
                </ul>
                <div className="cart-footer">
                  <button type="button" className="cart-remove" onClick={clearCart}>Clear cart</button>
                  <a className="btn-primary-sc cart-checkout" href={whatsappUrl(orderMessage)} target="_blank" rel="noopener noreferrer"><i className="fa fa-whatsapp" aria-hidden="true" /> Continue on WhatsApp <i className="fa fa-arrow-right" aria-hidden="true" /></a>
                </div>
                <p className="cart-disclaimer">No prices are assumed or charged here. We’ll confirm pricing, availability, and any delivery details with you.</p>
              </>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
