"use client";

import { useState, useEffect } from "react";
import { IconButton, Badge, Tooltip } from "@mui/material";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import { calculateCart, useCartStore } from "../store/cartStore";
import { CartDrawer } from "./CartDrawer";

export function CartBadge() {
  const [open, setOpen] = useState(false);

  // TODO (Übung 4): Hydration-Safe Zustand Cart
  // 1. Hole items aus useCartStore((state) => state.items)
  // 2. Berechne totalItems mit calculateCart(items)
  // 3. Verhindere Hydration-Mismatches durch einen mounted-State, der erst im useEffect auf true gesetzt wird:
  //    const [mounted, setMounted] = useState(false);
  //    useEffect(() => { setMounted(true); }, []);
  // 4. Zeige vor dem Mounten badgeContent={0}, danach totalItems:
  //    <Badge badgeContent={!mounted ? 0 : totalItems} ...>
  const totalItems = 0;

  return (
    <>
      <Tooltip title="Warenkorb öffnen">
        <IconButton color="inherit" onClick={() => setOpen(true)} aria-label="Warenkorb">
          <Badge badgeContent={totalItems} color="secondary">
            <ShoppingCartIcon />
          </Badge>
        </IconButton>
      </Tooltip>
      <CartDrawer open={open} onClose={() => setOpen(false)} />
    </>
  );
}
