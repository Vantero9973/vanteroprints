"use client";

import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/shopify";

export default function AddToCartSection({ variant }) {
  const { addToCart, updateQuantity, lineItems, loading } = useCart();
  const [selectedQty, setSelectedQty] = useState(1);

  const lineItem = lineItems.find(
    (line) => line.merchandise.id === variant.id && !line.sellingPlanAllocation,
  );
  const quantityInCart = lineItem?.quantity || 0;

  return (
    <div className="flex flex-col gap-6">
      <p className="font-display text-3xl text-text-primary">
        {formatPrice(variant.price.amount, variant.price.currencyCode)}
      </p>

      {!variant.availableForSale ? (
        <button disabled className="btn-outline w-full">
          Sold out
        </button>
      ) : (
        <div className="flex flex-col gap-2">
          <div className="flex items-stretch gap-2">
            <div className="flex items-center border border-rule rounded-[2px] px-1">
              <button
                onClick={() => setSelectedQty((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="w-8 h-full text-text-muted hover:text-text-primary transition-colors flex items-center justify-center"
              >
                −
              </button>
              <span className="text-sm text-text-primary w-6 text-center tabular-nums">
                {selectedQty}
              </span>
              <button
                onClick={() => setSelectedQty((q) => q + 1)}
                aria-label="Increase quantity"
                className="w-8 h-full text-text-muted hover:text-text-primary transition-colors flex items-center justify-center"
              >
                +
              </button>
            </div>

            <button
              onClick={() => {
                if (quantityInCart > 0) {
                  updateQuantity(lineItem.id, quantityInCart + selectedQty);
                } else {
                  addToCart(variant.id, selectedQty);
                }
              }}
              disabled={loading}
              className="btn-ink flex-1"
            >
              {loading ? "Adding…" : "Add to cart"}
            </button>
          </div>

          {quantityInCart > 0 && (
            <p className="text-sm text-text-muted">
              {quantityInCart} already in your cart
            </p>
          )}
        </div>
      )}
    </div>
  );
}
