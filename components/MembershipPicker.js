"use client";

import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/shopify";

function optionLabel(option) {
  if (option.recurring && option.deliveries === 1) return "Monthly";
  if (option.deliveries > 1) return `${option.deliveries} months prepaid`;
  return option.name;
}

export default function MembershipPicker({ options }) {
  const { addToCart, setOpen, lineItems, loading } = useCart();
  const available = options.filter((o) => o.availableForSale);
  const [selectedKey, setSelectedKey] = useState(available[0]?.key);
  const [error, setError] = useState(null);

  const selected = options.find((o) => o.key === selectedKey);

  // Monthly per-print price is the baseline for "save X%".
  const monthly = options.find((o) => o.deliveries === 1);
  const basePerPrint = monthly ? parseFloat(monthly.charge.amount) : null;

  const inCart = lineItems.some(
    (line) =>
      line.sellingPlanAllocation &&
      options.some(
        (o) => o.sellingPlanId === line.sellingPlanAllocation.sellingPlan.id,
      ),
  );

  if (available.length === 0) {
    return (
      <p className="text-sm text-text-muted py-4 border-y border-white/5">
        Memberships are closed for the moment. Check back soon.
      </p>
    );
  }

  async function join() {
    setError(null);
    const ok = await addToCart(selected.variantId, 1, {
      sellingPlanId: selected.sellingPlanId,
    });
    if (!ok)
      setError(
        "Something went wrong adding that to your cart. Please try again.",
      );
  }

  return (
    <div className="flex flex-col gap-6">
      <fieldset className="flex flex-col gap-3">
        <legend className="text-xs tracking-widest uppercase text-text-muted mb-3">
          Choose your membership
        </legend>
        {options.map((option) => {
          const perPrint = option.perDelivery || option.charge;
          const savings =
            basePerPrint && option.deliveries > 1
              ? Math.round(
                  (1 - parseFloat(perPrint.amount) / basePerPrint) * 100,
                )
              : 0;
          const checked = option.key === selectedKey;

          return (
            <label
              key={option.key}
              className={`flex items-center justify-between gap-4 border rounded-sm px-5 py-4 cursor-pointer transition-colors ${
                checked
                  ? "border-accent"
                  : "dark:border-white/10 border-black/20 hover:border-text-muted"
              } ${option.availableForSale ? "" : "opacity-50 cursor-not-allowed"}`}
            >
              <span className="flex items-center gap-4">
                <input
                  type="radio"
                  name="membership"
                  value={option.key}
                  checked={checked}
                  disabled={!option.availableForSale}
                  onChange={() => setSelectedKey(option.key)}
                  className="accent-[#c0392b]"
                />
                <span className="flex flex-col gap-1">
                  <span className="font-display text-lg text-text-primary">
                    {optionLabel(option)}
                  </span>
                  <span className="text-xs text-text-muted tracking-wide">
                    {option.deliveries > 1
                      ? `${formatPrice(option.charge.amount, option.charge.currencyCode)} every ${option.deliveries} months`
                      : "Billed monthly · cancel any time"}
                  </span>
                </span>
              </span>
              <span className="flex flex-col items-end gap-1">
                <span className="font-display text-xl text-accent whitespace-nowrap">
                  {formatPrice(perPrint.amount, perPrint.currencyCode)}
                  <span className="text-xs text-text-muted"> / print</span>
                </span>
                {savings > 0 && (
                  <span className="text-[10px] tracking-widest uppercase text-accent">
                    Save {savings}%
                  </span>
                )}
              </span>
            </label>
          );
        })}
      </fieldset>

      <p className="text-xs text-text-muted tracking-wide">
        Shipping is included, worldwide.
      </p>

      {inCart ? (
        <button
          onClick={() => setOpen(true)}
          className="w-full border border-accent text-accent text-xs font-medium tracking-widest uppercase py-4 rounded-sm hover:opacity-85 transition-opacity"
        >
          In your cart · view cart
        </button>
      ) : (
        <button
          onClick={join}
          disabled={loading || !selected?.availableForSale}
          className="w-full bg-[#c0392b] text-white text-xs font-medium tracking-widest uppercase py-4 rounded-sm hover:bg-[#a93226] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? "Adding..." : "Join the club"}
        </button>
      )}

      {error && <p className="text-xs text-accent">{error}</p>}
    </div>
  );
}
