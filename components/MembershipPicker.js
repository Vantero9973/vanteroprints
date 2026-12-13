"use client";

import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/shopify";

function optionLabel(option) {
  if (option.recurring && option.deliveries === 1) return "Monthly";
  if (option.deliveries > 1)
    return `${option.deliveries} months, paid up front`;
  return option.name;
}

export default function MembershipPicker({ options }) {
  const { addToCart, setOpen, lineItems, loading } = useCart();
  const available = options.filter((o) => o.availableForSale);
  const [selectedKey, setSelectedKey] = useState(available[0]?.key);
  const [error, setError] = useState(null);

  const selected = options.find((o) => o.key === selectedKey);

  // Monthly per-print price is the baseline for savings.
  const monthly = options.find((o) => o.deliveries === 1);
  const basePerPrint = monthly ? parseFloat(monthly.charge.amount) : null;

  // A membership is in the cart if a line matches one of these options.
  // Up-front lines with a gift recipient belong to the gift section instead.
  const inCart = lineItems.some((line) =>
    options.some((o) =>
      o.sellingPlanId
        ? line.sellingPlanAllocation?.sellingPlan.id === o.sellingPlanId
        : line.merchandise.id === o.variantId &&
          !line.sellingPlanAllocation &&
          !line.attributes?.some((a) => a.key === "Gift recipient"),
    ),
  );

  if (available.length === 0) {
    return (
      <p className="text-text-secondary py-4 border-y border-rule">
        Memberships are closed for the moment. Check back soon.
      </p>
    );
  }

  async function join() {
    setError(null);
    const ok = await addToCart(selected.variantId, 1, {
      sellingPlanId: selected.sellingPlanId,
    });
    if (!ok) setError("That didn't go into your cart. Please try again.");
  }

  return (
    <div className="flex flex-col gap-6">
      <fieldset>
        <legend className="sr-only">Choose a membership</legend>
        <div className="border-t border-rule">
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
                className={`flex items-center justify-between gap-4 border-b border-rule px-4 py-5 cursor-pointer transition-colors ${
                  checked ? "bg-sheet" : "hover:bg-sheet/60"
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
                    className="accent-[var(--indigo)] w-4 h-4"
                  />
                  <span className="flex flex-col gap-0.5">
                    <span className="font-display text-xl text-text-primary">
                      {optionLabel(option)}
                    </span>
                    <span className="text-sm text-text-muted">
                      {option.deliveries > 1
                        ? `${formatPrice(option.charge.amount, option.charge.currencyCode)} once for ${option.deliveries} prints${savings > 0 ? `, ${savings}% less per print` : ""}. Doesn't renew.`
                        : "Billed on the 1st. Cancel any time"}
                    </span>
                  </span>
                </span>
                <span className="font-display text-xl text-text-primary whitespace-nowrap tabular-nums">
                  {formatPrice(perPrint.amount, perPrint.currencyCode)}
                  <span className="text-sm text-text-muted font-body">
                    {" "}
                    a print
                  </span>
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>

      {inCart ? (
        <button onClick={() => setOpen(true)} className="btn-outline w-full">
          It&apos;s in your cart. View cart
        </button>
      ) : (
        <button
          onClick={join}
          disabled={loading || !selected?.availableForSale}
          className="btn-ink w-full"
        >
          {loading ? "Adding…" : "Join the club"}
        </button>
      )}

      {error && (
        <p role="alert" className="text-sm text-seal">
          {error}
        </p>
      )}
    </div>
  );
}
