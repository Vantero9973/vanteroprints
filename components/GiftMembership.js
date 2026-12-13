"use client";

import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/shopify";

export default function GiftMembership({ options }) {
  const { addToCart, loading } = useCart();
  const available = options.filter((o) => o.availableForSale);
  const [selectedKey, setSelectedKey] = useState(available[0]?.key);
  const [recipient, setRecipient] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState(null);

  const selected = options.find((o) => o.key === selectedKey);
  if (available.length === 0) return null;

  async function addGift(e) {
    e.preventDefault();
    setError(null);
    const ok = await addToCart(selected.variantId, 1, {
      sellingPlanId: selected.sellingPlanId,
      attributes: [
        { key: "Gift recipient", value: recipient },
        { key: "Gift message", value: message },
      ],
    });
    if (ok) {
      setRecipient("");
      setMessage("");
    } else {
      setError(
        "That didn't go into your cart. Please try again.",
      );
    }
  }

  const inputClass =
    "w-full bg-sheet border border-rule rounded-[2px] px-4 py-3 text-base text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent transition-colors";

  return (
    <form onSubmit={addGift} className="flex flex-col gap-5">
      <div
        className="flex flex-wrap gap-2"
        role="radiogroup"
        aria-label="Gift length"
      >
        {options.map((option) => {
          const checked = option.key === selectedKey;
          return (
            <button
              type="button"
              key={option.key}
              role="radio"
              aria-checked={checked}
              disabled={!option.availableForSale}
              onClick={() => setSelectedKey(option.key)}
              className={`flex-1 min-w-[120px] border rounded-[2px] px-4 py-3 text-left transition-colors disabled:opacity-50 ${
                checked
                  ? "border-accent bg-sheet"
                  : "border-rule hover:border-text-muted"
              }`}
            >
              <span className="block font-display text-lg text-text-primary">
                {option.deliveries > 1
                  ? `${option.deliveries} months`
                  : option.name}
              </span>
              <span className="block text-sm text-text-secondary mt-1 tabular-nums">
                {formatPrice(option.charge.amount, option.charge.currencyCode)}
              </span>
            </button>
          );
        })}
      </div>

      <label className="flex flex-col gap-2">
        <span className="text-sm text-text-secondary">Who it&apos;s for</span>
        <input
          required
          maxLength={100}
          value={recipient}
          onChange={(e) => setRecipient(e.target.value)}
          className={inputClass}
        />
      </label>

      <label className="flex flex-col gap-2">
        <span className="text-sm text-text-secondary">A note to include (optional)</span>
        <textarea
          rows={3}
          maxLength={400}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className={inputClass}
        />
      </label>

      <p className="text-sm text-text-muted leading-relaxed">
        At checkout, enter the recipient&apos;s shipping address. I&apos;ll
        include your note with their first print. Gift memberships end on their
        own and never renew.
      </p>

      <button
        type="submit"
        disabled={loading || !selected?.availableForSale}
        className="btn-outline w-full"
      >
        {loading ? "Adding…" : "Add gift to cart"}
      </button>

      {error && (
        <p role="alert" className="text-sm text-seal">
          {error}
        </p>
      )}
    </form>
  );
}
