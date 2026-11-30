"use client";

import {
  Drawer,
  Box,
  Typography,
  List,
  ListItem,
  ListItemText,
  IconButton,
  Button,
  Divider,
} from "@mui/material";
import { Close as CloseIcon, DeleteOutline as DeleteIcon } from "@mui/icons-material";
import { calculateCart, useCartStore } from "../store/cartStore";

interface Props {
  open: boolean;
  onClose: () => void;
}

export function CartDrawer({ open, onClose }: Props) {
  const items = useCartStore((state) => state.items);
  const removeItem = useCartStore((state) => state.removeItem);
  const clear = useCartStore((state) => state.clear);
  const { totalItems, totalPrice } = calculateCart(items);

  return (
    <Drawer anchor="right" open={open} onClose={onClose}>
      <Box sx={{ width: { xs: 300, sm: 380 }, p: 3, display: "flex", flexDirection: "column", height: "100%" }}>
        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 2 }}>
          <Typography variant="h6" fontWeight={800}>
            🛒 Warenkorb ({totalItems})
          </Typography>
          <IconButton size="small" onClick={onClose}>
            <CloseIcon />
          </IconButton>
        </Box>

        <Divider sx={{ mb: 2 }} />

        {items.length === 0 ? (
          <Box sx={{ flexGrow: 1, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Typography variant="body2" color="text.secondary">
              Noch leer. Füge ein Produkt hinzu!
            </Typography>
          </Box>
        ) : (
          <>
            <List sx={{ flexGrow: 1, overflowY: "auto" }}>
              {items.map((item) => (
                <ListItem
                  key={item.productId}
                  secondaryAction={
                    <IconButton
                      edge="end"
                      size="small"
                      aria-label={`${item.name} entfernen`}
                      onClick={() => removeItem(item.productId)}
                    >
                      <DeleteIcon fontSize="small" />
                    </IconButton>
                  }
                  sx={{ px: 0 }}
                >
                  <ListItemText
                    primary={`${item.emoji ? item.emoji + " " : ""}${item.name}`}
                    secondary={`${item.quantity}x ${item.price.toFixed(2)} € = ${(item.quantity * item.price).toFixed(2)} €`}
                    primaryTypographyProps={{ fontWeight: 600 }}
                  />
                </ListItem>
              ))}
            </List>

            <Box sx={{ pt: 2, borderTop: "1px solid", borderColor: "divider" }}>
              <Box sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}>
                <Typography variant="body1" fontWeight={700}>
                  Gesamtsumme:
                </Typography>
                <Typography variant="h6" fontWeight={800} color="primary">
                  {totalPrice.toFixed(2)} €
                </Typography>
              </Box>

              <Button
                variant="outlined"
                color="inherit"
                size="small"
                fullWidth
                onClick={clear}
                sx={{ mb: 1.5 }}
              >
                Warenkorb leeren
              </Button>

              <Button
                variant="contained"
                color="secondary"
                size="medium"
                fullWidth
                onClick={() => alert("Vielen Dank für deine Bestellung bei pixel & bohne!")}
              >
                Zur Kasse ({totalPrice.toFixed(2)} €)
              </Button>
            </Box>
          </>
        )}
      </Box>
    </Drawer>
  );
}
