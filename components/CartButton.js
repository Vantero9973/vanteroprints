"use client";

import { useCart } from "@/context/CartContext";

export default function CartButton() {
  const { itemCount, setOpen } = useCart();

  if (itemCount === 0) return null;

  return (
    <button
      onClick={() => setOpen(true)}
      aria-label={`Open cart, ${itemCount} ${itemCount === 1 ? "item" : "items"}`}
      className="btn-ink fixed bottom-[calc(1.5rem+env(safe-area-inset-bottom))] right-6 z-40 !px-5 shadow-[0_2px_0_var(--rule)]"
    >
      Cart
      <span className="font-display tabular-nums">{itemCount}</span>
    </button>
  );
}
