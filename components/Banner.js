"use client";

import { useState } from "react";

export default function Banner() {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div className="relative bg-accent text-on-accent px-10 h-11 flex items-center justify-center">
      <p className="text-sm text-center">Free US shipping on orders over $100</p>
      <button
        onClick={() => setDismissed(true)}
        className="absolute right-4 opacity-60 hover:opacity-100 transition-opacity text-xl leading-none cursor-pointer"
        aria-label="Dismiss"
      >
        ×
      </button>
    </div>
  );
}
