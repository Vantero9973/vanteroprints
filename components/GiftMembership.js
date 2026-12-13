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
        "Something went wrong adding that to your cart. Please try again.",
      );
    }
  }

  const inputClass =
    "w-full bg-transparent border dark:border-white/10 border-black/20 rounded-sm px-4 py-3 text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent transition-colors";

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
              className={`flex-1 min-w-[120px] border rounded-sm px-4 py-3 text-left transition-colors disabled:opacity-50 ${
                checked
                  ? "border-accent"
                  : "dark:border-white/10 border-black/20 hover:border-text-muted"
              }`}
            >
              <span className="block font-display text-base text-text-primary">
                {option.deliveries > 1
                  ? `${option.deliveries} months`
                  : option.name}
              </span>
              <span className="block text-sm text-accent mt-1">
                {formatPrice(option.charge.amount, option.charge.currencyCode)}
              </span>
            </button>
          );
        })}
      </div>

      <label className="flex flex-col gap-2">
        <span className="text-xs tracking-widest uppercase text-text-muted">
          Recipient&apos;s name
        </span>
        <input
          required
          maxLength={100}
          value={recipient}
          onChange={(e) => setRecipient(e.target.value)}
          className={inputClass}
        />
      </label>

      <label className="flex flex-col gap-2">
        <span className="text-xs tracking-widest uppercase text-text-muted">
          Gift note (optional)
        </span>
        <textarea
          rows={3}
          maxLength={400}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className={inputClass}
        />
      </label>

      <p className="text-xs text-text-muted leading-relaxed">
        At checkout, enter the recipient&apos;s shipping address. I&apos;ll
        include your note with their first print. Gift memberships end on their
        own and never renew.
      </p>

      <button
        type="submit"
        disabled={loading || !selected?.availableForSale}
        className="w-full border border-black/50 dark:border-white/50 text-text-primary text-xs font-medium tracking-widest uppercase py-4 rounded-sm dark:hover:border-white hover:border-black transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? "Adding..." : "Add gift to cart"}
      </button>

      {error && <p className="text-xs text-accent">{error}</p>}
    </form>
  );
}
