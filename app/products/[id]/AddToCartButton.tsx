"use client";

import { useState } from "react";
import { Button } from "@mui/material";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import CheckIcon from "@mui/icons-material/Check";
import type { Product } from "@/src/shared/types/product";
import { useCartStore } from "@/src/features/cart/store/cartStore";

export function AddToCartButton({ product }: { product: Product }) {
  const [added, setAdded] = useState(false);
  const addItem = useCartStore((state) => state.addItem);

  const handleClick = () => {
    addItem(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <Button
      variant="contained"
      color={added ? "success" : "primary"}
      size="large"
      startIcon={added ? <CheckIcon /> : <ShoppingCartIcon />}
      onClick={handleClick}
      sx={{ px: 4, py: 1.2, fontWeight: 700 }}
    >
      {added ? "Im Warenkorb" : "In den Warenkorb"}
    </Button>
  );
}
