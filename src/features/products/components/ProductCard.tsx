"use client";

import Link from "next/link";
import {
  Card,
  CardContent,
  CardActions,
  Typography,
  Button,
  Chip,
  Box,
} from "@mui/material";
import type { Product } from "../../../shared/types/product";
import { useCartStore } from "../../cart/store/cartStore";

export function ProductCard({ product }: { product: Product }) {
  const addItem = useCartStore((state) => state.addItem);

  return (
    <Card
      elevation={1}
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        transition: "transform 0.2s, box-shadow 0.2s",
        "&:hover": { transform: "translateY(-4px)", boxShadow: 3 },
      }}
    >
      <CardContent sx={{ flexGrow: 1 }}>
        <Box sx={{ fontSize: "2.5rem", mb: 1 }}>{product.emoji}</Box>
        <Chip label={product.category} size="small" color="secondary" sx={{ mb: 1 }} />
        <Typography variant="h6" component="h3" fontWeight={700} gutterBottom>
          {product.name}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {product.description}
        </Typography>
      </CardContent>
      <CardActions sx={{ justifyContent: "space-between", px: 2, pb: 2 }}>
        <Typography variant="h6" fontWeight={700} color="primary">
          {product.price.toFixed(2)} €
        </Typography>
        <Box>
          <Button
            size="small"
            variant="text"
            component={Link}
            href={`/products/${product.id}`}
            sx={{ mr: 1 }}
          >
            Details
          </Button>
          <Button size="small" variant="contained" onClick={() => addItem(product)}>
            + Warenkorb
          </Button>
        </Box>
      </CardActions>
    </Card>
  );
}
