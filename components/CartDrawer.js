"use client";

import Image from "next/image";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/shopify";

export default function CartDrawer() {
  const {
    open,
    setOpen,
    lineItems,
    itemCount,
    checkoutUrl,
    total,
    removeFromCart,
    updateQuantity,
    loading,
  } = useCart();

  if (!open) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#0e131c]/45 z-50"
        onClick={() => setOpen(false)}
      />

      {/* Drawer */}
      <div role="dialog"
        aria-label="Cart"
        className="fixed top-0 right-0 h-full w-full max-w-md bg-paper bg-grain border-l border-rule z-50 flex flex-col pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)]">
        {/* Header */}
        <div className="flex items-center justify-between px-6 h-[78px] border-b border-rule">
          <span className="font-display text-2xl flex items-baseline gap-2">
            Cart{" "}
            {itemCount > 0 && (
              <span className="text-text-muted text-base">{itemCount}</span>
            )}
          </span>
          <button
            onClick={() => setOpen(false)}
            className="text-text-muted hover:text-text-primary transition-colors text-2xl cursor-pointer"
            aria-label="Close cart"
          >
            ×
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {lineItems.length === 0 ? (
            <p className="text-text-secondary">Your cart is empty.</p>
          ) : (
            <div className="flex flex-col gap-6">
              {lineItems.map((line) => {
                const variant = line.merchandise;
                const product = variant.product;
                const image = product.images?.edges?.[0]?.node;

                return (
                  <div key={line.id} className="flex gap-4">
                    <div className="w-20 aspect-[5/7] relative bg-sheet overflow-hidden flex-shrink-0">
                      {image && (
                        <Image
                          src={image.url}
                          alt={image.altText || product.title}
                          fill
                          className="object-cover"
                        />
                      )}
                    </div>

                    <div className="flex flex-col gap-1 flex-1">
                      <span className="font-display text-lg text-text-primary leading-snug">
                        {product.title}
                      </span>
                      {variant.title !== "Default Title" && (
                        <span className="text-sm text-text-muted">
                          {variant.title}
                        </span>
                      )}
                      {line.sellingPlanAllocation && (
                        <span className="text-sm text-text-muted">
                          {line.sellingPlanAllocation.sellingPlan.name}
                        </span>
                      )}
                      {line.attributes
                        ?.filter((a) => a.key === "Gift recipient")
                        .map((a) => (
                          <span key={a.key} className="text-sm text-text-muted">
                            Gift for {a.value}
                          </span>
                        ))}
                      <span className="text-base text-text-primary mt-1 tabular-nums">
                        {formatPrice(
                          variant.price.amount,
                          variant.price.currencyCode,
                        )}
                      </span>

                      {/* Quantity controls */}
                      <div className="flex items-center gap-3 mt-2">
                        <button
                          aria-label="Decrease quantity"
                          onClick={() =>
                            updateQuantity(line.id, line.quantity - 1)
                          }
                          disabled={loading}
                          className="w-7 h-7 border border-rule text-text-muted hover:text-text-primary hover:border-text-muted transition-colors rounded-[2px] flex items-center justify-center text-base disabled:opacity-50"
                        >
                          −
                        </button>
                        <span className="text-base text-text-primary w-4 text-center">
                          {line.quantity}
                        </span>
                        <button
                          aria-label="Increase quantity"
                          onClick={() =>
                            updateQuantity(line.id, line.quantity + 1)
                          }
                          disabled={loading}
                          className="w-7 h-7 border border-rule text-text-muted hover:text-text-primary hover:border-text-muted transition-colors rounded-[2px] flex items-center justify-center text-base disabled:opacity-50"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    <button
                      onClick={() => removeFromCart(line.id)}
                      disabled={loading}
                      className="text-text-muted hover:text-text-primary transition-colors text-xl self-start disabled:opacity-50 cursor-pointer"
                      aria-label="Remove item"
                    >
                      ×
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer */}
        {lineItems.length > 0 && (
          <div className="px-6 py-6 border-t border-rule flex flex-col gap-4">
            <div className="flex justify-between items-baseline">
              <span className="text-text-secondary">Total</span>
              <span className="font-display text-2xl text-text-primary">
                {total && formatPrice(total.amount, total.currencyCode)}
              </span>
            </div>
            <a
              href={checkoutUrl}
              className="btn-ink w-full"
            >
              Checkout
            </a>
          </div>
        )}
      </div>
    </>
  );
}
