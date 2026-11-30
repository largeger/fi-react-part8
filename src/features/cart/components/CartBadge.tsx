"use client";

import { useState, useEffect } from "react";
import { IconButton, Badge, Tooltip } from "@mui/material";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import { calculateCart, useCartStore } from "../store/cartStore";
import { CartDrawer } from "./CartDrawer";

export function CartBadge() {
  const [mounted, setMounted] = useState(false);
  const [open, setOpen] = useState(false);
  const items = useCartStore((state) => state.items);
  const { totalItems } = calculateCart(items);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <>
      <Tooltip title="Warenkorb öffnen">
        <IconButton color="inherit" onClick={() => setOpen(true)} aria-label="Warenkorb">
          <Badge badgeContent={!mounted ? 0 : totalItems} color="secondary">
            <ShoppingCartIcon />
          </Badge>
        </IconButton>
      </Tooltip>
      <CartDrawer open={open} onClose={() => setOpen(false)} />
    </>
  );
}
