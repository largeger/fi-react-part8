"use client";

import Link from "next/link";
import { AppBar, Toolbar, Typography, Box, Button } from "@mui/material";
import { CartBadge } from "@/src/features/cart/components/CartBadge";

export function Navbar() {
  return (
    <AppBar position="sticky" color="primary" elevation={0}>
      <Toolbar>
        <Typography
          variant="h6"
          fontWeight={800}
          component={Link}
          href="/"
          sx={{
            flexGrow: 1,
            letterSpacing: "-0.5px",
            color: "inherit",
            textDecoration: "none",
          }}
        >
          pixel <em>&amp;</em> bohne
        </Typography>

        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <Button color="inherit" component={Link} href="/" size="small">
            Home
          </Button>
          <Button color="inherit" component={Link} href="/products" size="small">
            Shop
          </Button>
          <Button color="inherit" component={Link} href="/about" size="small">
            Über uns
          </Button>
          <CartBadge />
        </Box>
      </Toolbar>
    </AppBar>
  );
}
