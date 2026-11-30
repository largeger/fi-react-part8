"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export function CartBadge() {
  const [mounted, setMounted] = useState(false);
  const [count, setCount] = useState(0);

  useEffect(() => {
    setMounted(true);

    const updateCount = () => {
      try {
        const raw = localStorage.getItem("pixel_bohne_cart");
        if (raw) {
          const items = JSON.parse(raw);
          setCount(
            Array.isArray(items)
              ? items.reduce((acc: number, item: { qty?: number }) => acc + (item.qty || 1), 0)
              : 0
          );
        } else {
          setCount(0);
        }
      } catch {
        setCount(0);
      }
    };

    updateCount();
    window.addEventListener("cart-updated", updateCount);
    return () => window.removeEventListener("cart-updated", updateCount);
  }, []);

  return (
    <Link
      href="/cart"
      className="relative inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-semibold text-stone-700 hover:text-amber-900 bg-stone-100 hover:bg-stone-200 rounded-full transition"
    >
      <span>🛒</span>
      <span>Warenkorb</span>
      <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 text-xs font-bold text-white bg-amber-800 rounded-full">
        {!mounted ? "0" : count}
      </span>
    </Link>
  );
}
