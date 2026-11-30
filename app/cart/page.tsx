"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Container,
  Typography,
  Paper,
  Box,
  List,
  ListItem,
  ListItemText,
  IconButton,
  Button,
  Divider,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/DeleteOutline";
import { calculateCart, useCartStore } from "@/src/features/cart/store/cartStore";

export default function CartPage() {
  const [mounted, setMounted] = useState(false);
  const items = useCartStore((state) => state.items);
  const removeItem = useCartStore((state) => state.removeItem);
  const clear = useCartStore((state) => state.clear);
  const { totalItems, totalPrice } = calculateCart(items);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <Container maxWidth="md" sx={{ py: 6, textAlign: "center" }}>
        <Typography variant="body1" color="text.secondary">
          Lade Warenkorb...
        </Typography>
      </Container>
    );
  }

  return (
    <Container maxWidth="md" sx={{ py: 6 }}>
      <Typography variant="h4" fontWeight={800} gutterBottom>
        🛒 Dein Warenkorb
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 4 }}>
        Verwaltet über den Zustand-Store aus Modul 06 &amp; 07 mit hydrationssicherem Mounting.
      </Typography>

      {items.length === 0 ? (
        <Paper elevation={1} sx={{ p: 6, textAlign: "center", borderRadius: 3 }}>
          <Typography variant="h2" mb={2}>☕</Typography>
          <Typography variant="h6" color="text.secondary" gutterBottom>
            Dein Warenkorb ist aktuell leer.
          </Typography>
          <Button variant="contained" color="primary" component={Link} href="/products" sx={{ mt: 2 }}>
            Zum Shop
          </Button>
        </Paper>
      ) : (
        <Paper elevation={2} sx={{ p: 4, borderRadius: 3 }}>
          <List>
            {items.map((item) => (
              <ListItem
                key={item.productId}
                secondaryAction={
                  <IconButton edge="end" onClick={() => removeItem(item.productId)}>
                    <DeleteIcon />
                  </IconButton>
                }
                sx={{ py: 2 }}
              >
                <ListItemText
                  primary={`${item.emoji ? item.emoji + " " : ""}${item.name}`}
                  secondary={`${item.quantity}x ${item.price.toFixed(2)} €`}
                  primaryTypographyProps={{ fontWeight: 700, variant: "h6" }}
                />
                <Typography variant="h6" fontWeight={700} sx={{ mr: 4 }}>
                  {(item.quantity * item.price).toFixed(2)} €
                </Typography>
              </ListItem>
            ))}
          </List>

          <Divider sx={{ my: 3 }} />

          <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 2 }}>
            <Button variant="outlined" color="error" size="small" onClick={clear}>
              Warenkorb leeren
            </Button>
            <Box sx={{ textAlign: "right" }}>
              <Typography variant="caption" color="text.secondary" display="block">
                GESAMTSUMME ({totalItems} ARTIKEL)
              </Typography>
              <Typography variant="h4" fontWeight={800} color="primary">
                {totalPrice.toFixed(2)} €
              </Typography>
            </Box>
          </Box>
        </Paper>
      )}
    </Container>
  );
}
